import tokens from "virtual:token-catalog";
import type { Register } from "@tanstack/react-router";
import {
	createServerEntry,
	createStartHandler,
	defaultStreamHandler,
} from "@tanstack/react-start/server";
import { handleAgentRequest } from "./agents/handler";

const render = createStartHandler(defaultStreamHandler);

export default createServerEntry<Register>({
	fetch: (request, options) =>
		handleAgentRequest(
			request,
			(pageRequest) => render(pageRequest, options),
			tokens,
		),
});
