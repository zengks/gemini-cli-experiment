<script setup lang="ts">
import { ref } from 'vue';
import { X } from 'lucide-vue-next';

const foodOne = ref('');
const foodTwo = ref('');
const description = ref('');
const tagInput = ref('');
const tags = ref<string[]>([]);

const handleTagInput = (event: Event) => {
	const input = event.target as HTMLInputElement;
	if (input.value.includes(',')) {
		const newTag = tagInput.value.slice(0, -1).trim();
		addTag(newTag);
	}
};

const addTag = (tag: string) => {
	if (tag && !tags.value.includes(tag) && tags.value.length < 5) {
		tags.value.push(tag);
	}
	tagInput.value = '';
};

const removeTag = (index: number) => {
	tags.value.splice(index, 1);
};

const handleSubmit = (e) => {
	e.preventDefault();
	if (!foodOne.value || !foodTwo.value || !description.value) {
		alert('Please fill out all required fields.');
		return;
	}

	const comboData = {
		foodOne: foodOne.value,
		foodTwo: foodTwo.value,
		description: description.value,
		tags: tags.value,
	};

	console.log('New Combo Data:', comboData);

	// Clear form
	foodOne.value = '';
	foodTwo.value = '';
	description.value = '';
	tags.value = [];
};
</script>

<template>
	<div class="create-page">
		<h1 class="page-title">Create a New Combo</h1>
		<form @submit.prevent="handleSubmit" class="create-form">
			<div class="form-group">
				<label for="foodOne">Food One</label>
				<input type="text" id="foodOne" v-model="foodOne" required />
			</div>
			<div class="form-group">
				<label for="foodTwo">Food Two</label>
				<input type="text" id="foodTwo" v-model="foodTwo" required />
			</div>
			<div class="form-group">
				<label for="description">Description</label>
				<textarea id="description" v-model="description" rows="4" required></textarea>
			</div>
			<div class="form-group">
				<label for="tags">Tags (up to 5)</label>
				<input
					type="text"
					id="tags"
					v-model="tagInput"
					@input="handleTagInput"
					@keydown.enter.prevent="addTag(tagInput)"
					placeholder="e.g. sweet, savory, crunchy"
				/>
				<div class="tags-container">
					<div v-for="(tag, index) in tags" :key="index" class="tag-pill">
						<span>{{ tag }}</span>
						<button @click="removeTag(index)" class="remove-tag-btn">
							<X :size="16" />
						</button>
					</div>
				</div>
			</div>
			<button type="submit" class="btn submit-btn">Create Combo</button>
		</form>
	</div>
</template>

<style scoped>
.tags-container {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
	margin-top: 0.5rem;
}

.tag-pill {
	display: flex;
	align-items: center;
	background-color: var(--secondary-accent-color);
	color: var(--background-color);
	padding: 0.3rem 0.7rem;
	border-radius: 1rem;
	font-size: 0.9rem;
	font-weight: 500;
}

.remove-tag-btn {
	background: none;
	border: none;
	color: var(--background-color);
	cursor: pointer;
	margin-left: 0.5rem;
	display: flex;
	align-items: center;
}
</style>
