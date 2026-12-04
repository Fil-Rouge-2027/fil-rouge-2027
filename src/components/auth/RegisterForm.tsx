import { Link, useHydrated, useRouter } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { registerFn } from "../../server/auth";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import AuthHeader from "./AuthHeader";

export default function RegisterForm() {
	const router = useRouter();
	const hydrated = useHydrated();
	const [error, setError] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const formData = new FormData(event.currentTarget);

		setError("");
		setIsLoading(true);

		try {
			const result = await registerFn({
				data: {
					name: String(formData.get("name")),
					email: String(formData.get("email")),
					password: String(formData.get("password")),
				},
			});

			if ("error" in result && result.error) {
				setError(result.error);
				return;
			}

			await router.invalidate();
			await router.navigate({ to: "/" });
		} catch {
			setError("Something went wrong. Please try again.");
		} finally {
			setIsLoading(false);
		}
	}

	return (
		<form method="post" onSubmit={handleSubmit} className="w-full max-w-sm">
			<fieldset disabled={!hydrated || isLoading} className="space-y-6">
				<AuthHeader title="Welcome to Cairn.">
					Already have an account?{" "}
					<Link to="/login" className="underline underline-offset-4">
						Sign in
					</Link>
				</AuthHeader>

				<div className="space-y-4">
					<div className="space-y-2">
						<Label htmlFor="name">Name</Label>
						<Input
							id="name"
							name="name"
							autoComplete="name"
							minLength={2}
							maxLength={100}
							required
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="email">Email</Label>
						<Input
							id="email"
							name="email"
							type="email"
							placeholder="m@example.com"
							autoComplete="username"
							maxLength={255}
							required
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="password">Password</Label>
						<Input
							id="password"
							name="password"
							type="password"
							autoComplete="new-password"
							minLength={12}
							maxLength={128}
							aria-describedby="password-hint"
							required
						/>
						<p id="password-hint" className="text-xs text-muted-foreground">
							At least 12 characters.
						</p>
					</div>
				</div>

				<p role="alert" className="text-sm text-destructive">
					{error}
				</p>

				<Button type="submit" size="lg" className="w-full rounded-full">
					{isLoading ? "Creating account..." : "Create Account"}
				</Button>

				<p className="text-center text-xs text-muted-foreground">
					By clicking continue, you agree to our Terms of Service and Privacy
					Policy.
				</p>
			</fieldset>
		</form>
	);
}
