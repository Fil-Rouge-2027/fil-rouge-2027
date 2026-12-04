import { MountainSnow } from "lucide-react";
import type { ReactNode } from "react";

type AuthHeaderProps = {
	title: string;
	children?: ReactNode;
};

export default function AuthHeader({ title, children }: AuthHeaderProps) {
	return (
		<div className="flex flex-col items-center gap-2 text-center">
			<MountainSnow aria-hidden="true" className="size-8 text-primary" />
			<h1 className="text-2xl font-bold">{title}</h1>
			{children && <p className="text-sm text-muted-foreground">{children}</p>}
		</div>
	);
}
