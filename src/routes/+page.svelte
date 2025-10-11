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
    <meta name="description" content="Join the waitlist for Chowbenin, the food delivery service that makes ordering food easy for students in Cotonou. Pay in Naira, get food delivered fast!" />

    <!-- OG and Twitter meta tags -->
    <meta property="og:title" content="Chowbenin - Food Delivery Made Easy for Students" />
    <meta property="og:description" content="Join the waitlist for Chowbenin, the food delivery service that makes ordering food easy for students in Cotonou. Pay in Naira, get food delivered fast!" />
    <meta property="og:image" content="/images/banner.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Chowbenin - Food Delivery Made Easy for Students" />
    <meta name="twitter:description" content="Join the waitlist for Chowbenin, the food delivery service that makes ordering food easy for students in Cotonou. Pay in Naira, get food delivered fast!" />
    <meta name="twitter:image" content="/images/banner.png" />
</svelte:head>

<div class="min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
	<div class="w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
		<!-- Left side - Hero content -->
		<div class="space-y-4 sm:space-y-6 text-center lg:text-left order-1 max-w-lg mx-auto lg:mx-0 lg:max-w-none">
			<div class="inline-block lg:block">
				<img src="/images/wordmark-logo.svg" alt="Chowbenin" class="h-10 sm:h-12 md:h-14 mx-auto lg:mx-0" />
			</div>
			
			<h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl font-black text-text-heading leading-tight">
				Food Delivery Made <span class="text-primary">Easy</span> for Students
			</h1>
			
			<p class="text-base sm:text-lg md:text-xl text-text-muted leading-relaxed">
				No more searching for vendor WhatsApp numbers. No more currency exchange wahala. 
				Order food, pay in Naira, get it delivered. Simple.
			</p>

			<div class="flex flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start text-xs sm:text-sm md:text-base">
				<div class="flex items-center gap-2 bg-secondary/10 text-secondary px-3 sm:px-4 py-2 rounded-full font-medium">
					<span class="text-lg sm:text-xl">🍲</span>
					<span>Discover Vendors</span>
				</div>
				<div class="flex items-center gap-2 bg-primary/10 text-primary px-3 sm:px-4 py-2 rounded-full font-medium">
					<span class="text-lg sm:text-xl">💰</span>
					<span>Pay in Naira</span>
				</div>
				<div class="flex items-center gap-2 bg-tertiary/20 text-tertiary-800 px-3 sm:px-4 py-2 rounded-full font-medium">
					<span class="text-lg sm:text-xl">🚀</span>
					<span>Fast Delivery</span>
				</div>
			</div>
		</div>

		<!-- Right side - Waitlist form -->
		<div class="w-full order-2 max-w-md mx-auto lg:max-w-none">
			<div class="bg-white rounded-xl sm:rounded-2xl shadow-xl shadow-primary/10 p-6 sm:p-8 border border-border">
				{#if !isSubmitted}
					<div class="space-y-5 sm:space-y-6">
						<div class="text-center space-y-1.5 sm:space-y-2">
							<h2 class="text-xl sm:text-2xl md:text-3xl font-bold text-text-heading">
								Join the Waitlist
							</h2>
							<p class="text-sm sm:text-base text-text-muted">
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
									class="w-full px-4 py-3.5 sm:py-3 text-base rounded-lg border-2 border-border focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all placeholder:text-text-muted/50 touch-manipulation"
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
										class="pl-2 pr-1 sm:pl-3 sm:pr-2 py-3.5 sm:py-3 text-sm sm:text-base rounded-lg border-2 border-border focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all bg-white w-[100px] sm:w-[110px] flex-shrink-0 touch-manipulation appearance-none bg-no-repeat bg-right"
										style="background-image: url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%2712%27 viewBox=%270 0 12 12%27%3E%3Cpath fill=%27%23666%27 d=%27M10.293 3.293L6 7.586 1.707 3.293A1 1 0 00.293 4.707l5 5a1 1 0 001.414 0l5-5a1 1 0 10-1.414-1.414z%27/%3E%3C/svg%3E'); background-position: right 0.25rem center; background-size: 1rem;"
									>
										{#each countryCodes as { code, country, flag }}
											<option value={code}>
												{flag} {code}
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
										class="flex-1 min-w-0 px-3 sm:px-4 py-3.5 sm:py-3 text-base rounded-lg border-2 border-border focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all placeholder:text-text-muted/50 touch-manipulation"
									/>
								</div>
								<p class="text-xs text-text-muted">
									Enter your number without the country code
								</p>
							</div>

							<!-- Submit button -->
							<button
								type="submit"
								disabled={isSubmitting}
								class="w-full bg-primary hover:bg-primary-dark active:bg-primary-dark text-white font-bold py-4 sm:py-4 text-base sm:text-lg rounded-lg transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg shadow-primary/30 touch-manipulation mt-6 sm:mt-5"
							>
								{#if isSubmitting}
									<span class="flex items-center justify-center gap-2">
										<svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
											<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
											<path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
										</svg>
										Joining...
									</span>
								{:else}
									Join Waitlist
								{/if}
							</button>

							<!-- Error message -->
							{#if errorMessage}
								<div class="mt-3 p-3 bg-error/10 border border-error/20 rounded-lg">
									<p class="text-sm text-error text-center flex items-center justify-center gap-2">
										<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
										</svg>
										<span>{errorMessage}</span>
									</p>
								</div>
							{/if}
						</form>

						<p class="text-xs text-center text-text-muted">
							We'll notify you via WhatsApp when we launch 🚀
						</p>
					</div>
				{:else}
					<!-- Success message -->
					<div class="text-center space-y-3 sm:space-y-4 py-6 sm:py-8">
						<div class="w-16 h-16 sm:w-20 sm:h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto animate-bounce-once">
							<svg class="w-8 h-8 sm:w-10 sm:h-10 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
							</svg>
						</div>
						<h3 class="text-xl sm:text-2xl font-bold text-text-heading px-4">
							You're on the list! 🎉
						</h3>
						<p class="text-sm sm:text-base text-text-muted max-w-sm mx-auto px-4">
							Thanks for joining, {name}! We'll reach out on <span class="font-medium text-text-heading break-all">{countryCode}{phoneNumber}</span> when we launch.
						</p>
					</div>
				{/if}
			</div>

			<!-- Social proof -->
			<div class="mt-4 sm:mt-6 text-center">
				<p class="text-xs sm:text-sm text-text-muted">
					Trusted by students across Cotonou 🇧🇯
				</p>
			</div>
		</div>
	</div>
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
		0%, 100% {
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
