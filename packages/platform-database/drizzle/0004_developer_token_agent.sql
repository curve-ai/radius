-- Agent tokens: a developer token with agent_id set works for that one agent
-- only. Existing rows stay NULL and remain organization tokens, valid for
-- every agent in their organization, so no data changes.
ALTER TABLE "radius_platform"."developer_tokens" ADD COLUMN "agent_id" uuid;--> statement-breakpoint
ALTER TABLE "radius_platform"."developer_tokens" ADD CONSTRAINT "developer_tokens_agent_id_agents_agent_id_fk" FOREIGN KEY ("agent_id") REFERENCES "radius_platform"."agents"("agent_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "developer_tokens_agent_idx" ON "radius_platform"."developer_tokens" USING btree ("agent_id");
