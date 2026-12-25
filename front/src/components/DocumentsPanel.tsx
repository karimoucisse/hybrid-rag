import { Panel } from "./Panel"

export const DocumentsPanel = ({ visible }: { visible: boolean }) => {
	return (

		<Panel title="Documents" visible={visible}>
			<div className="mx-2 mb-2 flex min-h-0 flex-1 flex-col rounded-box border-2 border-dashed p-2 transition-colors">
				<button className="btn btn-primary w-full">
					Ajouter des documents
				</button>
			</div>
		</Panel>
	)
}
