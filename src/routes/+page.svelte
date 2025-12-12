<script lang="ts">
	import { addWaitlistEntry } from '$lib/waitlist';

	let name = '';
	let phoneNumber = '';
	let countryCode = '+234'; // Default to Nigeria
	let isSubmitted = false;
	let isSubmitting = false;
	let errorMessage = '';

	const countryCodes = [
		{ code: '+234', country: 'Nigeria', flag: '🇳🇬' },
		{ code: '+229', country: 'Benin', flag: '🇧🇯' },
		{ code: '+233', country: 'Ghana', flag: '🇬🇭' },
		{ code: '+228', country: 'Togo', flag: '🇹🇬' }
	];

	async function handleSubmit(event: Event) {
		event.preventDefault();

		if (!name.trim() || !phoneNumber.trim()) {
			return;
		}

		isSubmitting = true;
		errorMessage = '';

		try {
			// Remove leading zero if present
			let cleanedPhoneNumber = phoneNumber.trim();
			if (cleanedPhoneNumber.startsWith('0')) {
				cleanedPhoneNumber = cleanedPhoneNumber.substring(1);
			}

			const fullPhone = `${countryCode}${cleanedPhoneNumber}`;

			// Submit to Firebase
			const docId = await addWaitlistEntry({
				name: name.trim(),
				phone: fullPhone
			});

			isSubmitted = true;

			// Reset form after 5 seconds
			setTimeout(() => {
				isSubmitted = false;
				name = '';
				phoneNumber = '';
			}, 5000);
		} catch (error) {
			console.error('Error adding to waitlist:', error);
			errorMessage = 'Oops! Something went wrong. Please try again.';
		} finally {
			isSubmitting = false;
		}
	}
</script>

<svelte:head>
	<title>Chowbenin - Food Delivery Made Easy for Students</title>
	<meta
		name="description"
		content="Join the waitlist for Chowbenin, the food delivery service that makes ordering food easy for students in Cotonou. Pay in Naira, get food delivered fast!"
	/>

	<!-- OG and Twitter meta tags -->
	<meta property="og:title" content="Chowbenin - Food Delivery Made Easy for Students" />
	<meta
		property="og:description"
		content="Join the waitlist for Chowbenin, the food delivery service that makes ordering food easy for students in Cotonou. Pay in Naira, get food delivered fast!"
	/>
	<meta property="og:image" content="/images/banner.png" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Chowbenin - Food Delivery Made Easy for Students" />
	<meta
		name="twitter:description"
		content="Join the waitlist for Chowbenin, the food delivery service that makes ordering food easy for students in Cotonou. Pay in Naira, get food delivered fast!"
	/>
	<meta name="twitter:image" content="/images/banner.png" />
</svelte:head>

<div
	class="flex min-h-screen w-full flex-col overflow-x-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5"
>
	<div class="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
		<div class="mx-auto grid w-full max-w-6xl items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12">
			<!-- Left side - Hero content -->
			<div
				class="order-1 mx-auto max-w-lg space-y-4 text-center sm:space-y-6 lg:mx-0 lg:max-w-none lg:text-left"
			>
				<div class="inline-block lg:block">
					<img
						src="/images/wordmark-logo.svg"
						alt="Chowbenin"
						class="mx-auto h-10 sm:h-12 md:h-14 lg:mx-0"
					/>
				</div>

				<h1
					class="text-3xl leading-tight font-black text-text-heading sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl"
				>
					Food Delivery Made <span class="text-primary">Easy</span> for Students
				</h1>

				<p class="text-base leading-relaxed text-text-muted sm:text-lg md:text-xl">
					No more searching for vendor WhatsApp numbers. No more currency exchange wahala. Order
					food, pay in Naira, get it delivered. Simple.
				</p>

				<div
					class="flex flex-wrap justify-center gap-3 text-xs sm:gap-4 sm:text-sm md:text-base lg:justify-start"
				>
					<div
						class="flex items-center gap-2 rounded-full bg-secondary/10 px-3 py-2 font-medium text-secondary sm:px-4"
					>
						<span class="text-lg sm:text-xl">🍲</span>
						<span>Discover Vendors</span>
					</div>
					<div
						class="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-2 font-medium text-primary sm:px-4"
					>
						<span class="text-lg sm:text-xl">💰</span>
						<span>Pay in Naira</span>
					</div>
					<div
						class="text-tertiary-800 flex items-center gap-2 rounded-full bg-tertiary/20 px-3 py-2 font-medium sm:px-4"
					>
						<span class="text-lg sm:text-xl">🚀</span>
						<span>Fast Delivery</span>
					</div>
				</div>
			</div>

			<!-- Right side - Waitlist form -->
			<div class="order-2 mx-auto w-full max-w-md lg:max-w-none">
				<div
					class="rounded-xl border border-border bg-white p-6 shadow-xl shadow-primary/10 sm:rounded-2xl sm:p-8"
				>
					{#if !isSubmitted}
						<div class="space-y-5 sm:space-y-6">
							<div class="space-y-1.5 text-center sm:space-y-2">
								<h2 class="text-xl font-bold text-text-heading sm:text-2xl md:text-3xl">
									Join the Waitlist
								</h2>
								<p class="text-sm text-text-muted sm:text-base">
									Be the first to know when we launch in Cotonou
								</p>
							</div>

							<form on:submit={handleSubmit} class="space-y-4 sm:space-y-5">
								<!-- Name input -->
								<div class="space-y-2">
									<label for="name" class="block text-sm font-medium text-text-heading">
										Full Name
									</label>
									<input
										id="name"
										type="text"
										bind:value={name}
										placeholder="Enter your full name"
										required
										class="w-full touch-manipulation rounded-lg border-2 border-border px-4 py-3.5 text-base transition-all outline-none placeholder:text-text-muted/50 focus:border-primary focus:ring-1 focus:ring-primary/20 sm:py-3"
									/>
								</div>

								<!-- Phone number input with country code -->
								<div class="space-y-2">
									<label for="phone" class="block text-sm font-medium text-text-heading">
										Phone Number
									</label>
									<div class="flex gap-2">
										<select
											bind:value={countryCode}
											class="w-[100px] flex-shrink-0 touch-manipulation appearance-none rounded-lg border-2 border-border bg-white bg-right bg-no-repeat py-3.5 pr-1 pl-2 text-sm transition-all outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 sm:w-[110px] sm:py-3 sm:pr-2 sm:pl-3 sm:text-base"
											style="background-image: url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%2712%27 viewBox=%270 0 12 12%27%3E%3Cpath fill=%27%23666%27 d=%27M10.293 3.293L6 7.586 1.707 3.293A1 1 0 00.293 4.707l5 5a1 1 0 001.414 0l5-5a1 1 0 10-1.414-1.414z%27/%3E%3C/svg%3E'); background-position: right 0.25rem center; background-size: 1rem;"
										>
											{#each countryCodes as { code, country, flag }}
												<option value={code}>
													{flag}
													{code}
												</option>
											{/each}
										</select>
										<input
											id="phone"
											type="tel"
											bind:value={phoneNumber}
											placeholder="8012345678"
											required
											pattern="[0-9]*"
											inputmode="numeric"
											class="min-w-0 flex-1 touch-manipulation rounded-lg border-2 border-border px-3 py-3.5 text-base transition-all outline-none placeholder:text-text-muted/50 focus:border-primary focus:ring-1 focus:ring-primary/20 sm:px-4 sm:py-3"
										/>
									</div>
									<p class="text-xs text-text-muted">Enter your number without the country code</p>
								</div>

								<!-- Submit button -->
								<button
									type="submit"
									disabled={isSubmitting}
									class="mt-6 w-full transform touch-manipulation rounded-lg bg-primary py-4 text-base font-bold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary-dark active:scale-[0.98] active:bg-primary-dark disabled:transform-none disabled:cursor-not-allowed disabled:opacity-50 sm:mt-5 sm:py-4 sm:text-lg"
								>
									{#if isSubmitting}
										<span class="flex items-center justify-center gap-2">
											<svg
												class="h-5 w-5 animate-spin"
												xmlns="http://www.w3.org/2000/svg"
												fill="none"
												viewBox="0 0 24 24"
											>
												<circle
													class="opacity-25"
													cx="12"
													cy="12"
													r="10"
													stroke="currentColor"
													stroke-width="4"
												></circle>
												<path
													class="opacity-75"
													fill="currentColor"
													d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
												></path>
											</svg>
											Joining...
										</span>
									{:else}
										Join Waitlist
									{/if}
								</button>

								<!-- Error message -->
								{#if errorMessage}
									<div class="mt-3 rounded-lg border border-error/20 bg-error/10 p-3">
										<p
											class="flex items-center justify-center gap-2 text-center text-sm text-error"
										>
											<svg
												class="h-4 w-4 flex-shrink-0"
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24"
											>
												<path
													stroke-linecap="round"
													stroke-linejoin="round"
													stroke-width="2"
													d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
												></path>
											</svg>
											<span>{errorMessage}</span>
										</p>
									</div>
								{/if}
							</form>

							<p class="text-center text-xs text-text-muted">
								We'll notify you via WhatsApp when we launch 🚀
							</p>
						</div>
					{:else}
						<!-- Success message -->
						<div class="space-y-3 py-6 text-center sm:space-y-4 sm:py-8">
							<div
								class="animate-bounce-once mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10 sm:h-20 sm:w-20"
							>
								<svg
									class="h-8 w-8 text-secondary sm:h-10 sm:w-10"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M5 13l4 4L19 7"
									></path>
								</svg>
							</div>
							<h3 class="px-4 text-xl font-bold text-text-heading sm:text-2xl">
								You're on the list! 🎉
							</h3>
							<p class="mx-auto max-w-sm px-4 text-sm text-text-muted sm:text-base">
								Thanks for joining, {name}! We'll reach out on
								<span class="font-medium break-all text-text-heading"
									>{countryCode}{phoneNumber}</span
								> when we launch.
							</p>
						</div>
					{/if}
				</div>

				<!-- Social proof -->
				<div class="mt-4 text-center sm:mt-6">
					<p class="text-xs text-text-muted sm:text-sm">Trusted by students across Cotonou 🇧🇯</p>
				</div>
			</div>
		</div>
	</div>

	<!-- Footer with copyright and business information -->
	<footer
		class="w-full border-t border-border/50 bg-white/50 px-4 py-6 backdrop-blur-sm sm:px-6 lg:px-8"
	>
		<div
			class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-text-muted sm:flex-row sm:text-sm"
		>
			<div class="text-center sm:text-left">
				<p>&copy; {new Date().getFullYear()} Chowbenin. All rights reserved.</p>
				<p class="mt-0.5 text-xs">
					A product of <span class="font-medium text-text-heading"
						>Mafflle Technology Enterprise</span
					>
				</p>
			</div>
			<div class="text-center sm:text-right">
				<p class="text-xs">
					Built by <span class="font-medium text-primary">Mafflle Technology Enterprise</span>
				</p>
			</div>
		</div>
	</footer>
</div>

<style>
	/* Custom animations */
	@keyframes fadeIn {
		from {
			opacity: 0;
			transform: translateY(10px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes bounceOnce {
		0%,
		100% {
			transform: scale(1);
		}
		50% {
			transform: scale(1.1);
		}
	}

	:global(body) {
		animation: fadeIn 0.5s ease-out;
	}

	:global(.animate-bounce-once) {
		animation: bounceOnce 0.6s ease-out;
	}

	/* Improve tap highlighting on mobile */
	:global(input),
	:global(select),
	:global(button) {
		-webkit-tap-highlight-color: rgba(223, 110, 29, 0.1);
	}

	/* Better text rendering on mobile */
	:global(*) {
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
	}

	/* Prevent zoom on input focus for iOS */
	@media screen and (max-width: 768px) {
		:global(input),
		:global(select) {
			font-size: 16px !important;
		}
	}
</style>
