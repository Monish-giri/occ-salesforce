CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TABLE IF NOT EXISTS shipments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 sf_order_id char(18) NOT NULL UNIQUE,
 sf_account_id char(18) NOT NULL,
 carrier text NOT NULL,
 status text NOT NULL CHECK (status IN ('Pending','Packed','Shipped','Delayed','Delivered')),
 eta timestamptz,
 updated_at timestamptz NOT NULL DEFAULT now(),
 CHECK (sf_order_id ~ '^[A-Za-z0-9]{15}([A-Za-z0-9]{3})?$'),
 CHECK (sf_account_id ~ '^[A-Za-z0-9]{15}([A-Za-z0-9]{3})?$')
);
CREATE INDEX IF NOT EXISTS shipments_account_order_idx ON shipments(sf_account_id,sf_order_id);
CREATE TABLE IF NOT EXISTS shipment_events (
 id bigserial PRIMARY KEY,
 shipment_id uuid NOT NULL REFERENCES shipments(id) ON DELETE CASCADE,
 type text NOT NULL,
 detail jsonb NOT NULL DEFAULT '{}'::jsonb,
 occurred_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS shipment_events_timeline_idx ON shipment_events(shipment_id,occurred_at DESC);
CREATE TABLE IF NOT EXISTS stock_levels (
 sku text NOT NULL, warehouse text NOT NULL,
 on_hand integer NOT NULL CHECK(on_hand >= 0),
 reserved integer NOT NULL CHECK(reserved >= 0 AND reserved <= on_hand),
 updated_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(sku,warehouse)
);
CREATE TABLE IF NOT EXISTS shipment_order_lines (
 sf_order_id char(18) NOT NULL, sku text NOT NULL, PRIMARY KEY(sf_order_id,sku)
);
CREATE INDEX IF NOT EXISTS shipment_order_lines_sku_idx ON shipment_order_lines(sku);
CREATE OR REPLACE FUNCTION notify_shipment_event() RETURNS trigger AS $$
BEGIN
 PERFORM pg_notify('occ_shipment_events',json_build_object('id',NEW.id,'shipment_id',NEW.shipment_id,'type',NEW.type,'detail',NEW.detail,'occurred_at',NEW.occurred_at)::text);
 RETURN NEW;
END;
$$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS shipment_event_notify ON shipment_events;
CREATE TRIGGER shipment_event_notify AFTER INSERT ON shipment_events FOR EACH ROW EXECUTE FUNCTION notify_shipment_event();
