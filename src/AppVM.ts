import { signal } from '@preact/signals';

export class MyAppVM {
	public readonly counter = signal(0);

	public increment() {
		this.counter.value++;
	}

	public decrement() {
		this.counter.value--;
	}
}
