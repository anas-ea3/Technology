<template>
  <div class="faq-data">
    <div class="container m-auto">
      <div class="faq-container-body w-full">
        <h1 class="text-4xl">FAQ</h1>
      </div>
      <section>
        <div class="faq">
          <div class="question">
            <h3>What Is RadixHR?</h3>
          </div>
          <div class="answer">
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.<br />
              Lorem Ipsum has been the industry's standard dummy text ever since
              the 1500s,<br />
              when an unknown printer took a galley of type and scrambled it to
              make a type specimen book.
            </p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
<script lang="ts">
import Vue from 'vue'
export default Vue.extend({
  layout: 'IndexLayout',
})
</script>
<style>
.faq-container-body h1 {
  margin: auto;
  text-align: center;
  padding-top: 80px;
  padding-bottom: 80px;
  font-size: 80px;
  font-style: unset;
}
.faq {
  max-width: 700px;
  margin-bottom: 30px;
  font-style: italic;
  border-bottom: 2px solid #703a95;
  cursor: pointer;
}
.question{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.question h3{
  font-size: 30px;
}
.answer p{ 
  @apply mb-2 text-sm text-gray-500;
}
</style>
