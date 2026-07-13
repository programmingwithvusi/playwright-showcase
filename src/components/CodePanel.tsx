import React, { useState } from 'react';
import styles from './CodePanel.module.css';

// Arrow characters that are safe inside dangerouslySetInnerHTML HTML strings
// must use the HTML entity =&gt; instead of => to avoid the JSX parser treating > as a tag.

const HIGHLIGHTED_CODE_LANDINGPAGE = `<span class="tok-com button button-orange-pink">// tests/loadingpage.spec.ts</span>
<span class="tok-kw">import</span> <span class="tok-punc">{</span> test<span class="tok-punc">,</span> expect <span class="tok-punc">}</span> <span class="tok-kw">from</span> <span class="tok-str">'@playwright/test'</span>
test<span class="tok-punc">.</span><span class="tok-fn">describe</span><span class="tok-punc">(</span><span class="tok-str">'navigation'</span><span class="tok-punc">,</span> <span class="tok-punc">(</span><span class="tok-punc">)</span> <span class="tok-kw">=&gt;</span> <span class="tok-punc">{</span>
    test<span class="tok-punc">.</span><span class="tok-fn">beforeEach</span><span class="tok-punc">(</span><span class="tok-kw">async</span> <span class="tok-punc">(</span><span class="tok-punc">{</span> page <span class="tok-punc">}</span><span class="tok-punc">)</span> <span class="tok-kw">=&gt;</span> <span class="tok-punc">{</span>
        <span class="tok-com">// Go to the starting url before each test.</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">goto</span><span class="tok-punc">(</span><span class="tok-str">'/'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

    <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

    test<span class="tok-punc">(</span><span class="tok-str">'loading landing page'</span><span class="tok-punc">,</span> <span class="tok-kw">async</span> <span class="tok-punc">(</span><span class="tok-punc">{</span> page <span class="tok-punc">}</span><span class="tok-punc">)</span> <span class="tok-kw">=&gt;</span> <span class="tok-punc">{</span>

        <span class="tok-kw">await</span> <span class="tok-fn">expect</span><span class="tok-punc">(</span>page<span class="tok-punc">.</span><span class="tok-fn">locator</span><span class="tok-punc">(</span><span class="tok-str">'h1'</span><span class="tok-punc">)</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">toContainText</span><span class="tok-punc">(</span><span class="tok-str">'Repair Shop'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> <span class="tok-fn">expect</span><span class="tok-punc">(</span>page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'link'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">/Login/</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">toHaveText</span><span class="tok-punc">(</span><span class="tok-str">'Login'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> <span class="tok-fn">expect</span><span class="tok-punc">(</span>page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'link'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">/Log in to get started/</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">toHaveText</span><span class="tok-punc">(</span><span class="tok-str">'Log in to get started'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

    <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

<span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">;</span>`;

const HIGHLIGHTED_CODE_ADDVEHICLES = `<span class="tok-kw button button-blue-purple">import</span> <span class="tok-punc">{</span> test<span class="tok-punc">,</span> expect <span class="tok-punc">}</span> <span class="tok-kw">from</span> <span class="tok-str">'@playwright/test'</span><span class="tok-punc">;</span>

test<span class="tok-punc">.</span><span class="tok-fn">describe</span><span class="tok-punc">(</span><span class="tok-str">'navigation vehicles page'</span><span class="tok-punc">,</span> <span class="tok-punc">(</span><span class="tok-punc">)</span> <span class="tok-kw">=&gt;</span> <span class="tok-punc">{</span>
    test<span class="tok-punc">.</span><span class="tok-fn">beforeEach</span><span class="tok-punc">(</span><span class="tok-kw">async</span> <span class="tok-punc">(</span><span class="tok-punc">{</span> page <span class="tok-punc">}</span><span class="tok-punc">)</span> <span class="tok-kw">=&gt;</span> <span class="tok-punc">{</span>
        <span class="tok-com">// Go to the starting url before each test.</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">goto</span><span class="tok-punc">(</span><span class="tok-str">'/'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
    <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

    test<span class="tok-punc">(</span><span class="tok-str">'login page and can add a vehicle'</span><span class="tok-punc">,</span> <span class="tok-kw">async</span> <span class="tok-punc">(</span><span class="tok-punc">{</span> page <span class="tok-punc">}</span><span class="tok-punc">)</span> <span class="tok-kw">=&gt;</span> <span class="tok-punc">{</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">waitForLoadState</span><span class="tok-punc">(</span><span class="tok-str">'networkidle'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> <span class="tok-fn">expect</span><span class="tok-punc">(</span>page<span class="tok-punc">.</span><span class="tok-fn">locator</span><span class="tok-punc">(</span><span class="tok-str">'h1'</span><span class="tok-punc">)</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">toContainText</span><span class="tok-punc">(</span><span class="tok-str">'Repair Shop'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> <span class="tok-fn">expect</span><span class="tok-punc">(</span>page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'link'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">/Log in to get started/</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">toHaveText</span><span class="tok-punc">(</span><span class="tok-str">'Log in to get started'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">waitForLoadState</span><span class="tok-punc">(</span><span class="tok-str">'networkidle'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">click</span><span class="tok-punc">(</span><span class="tok-str">'text=Log in to get started'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">waitForLoadState</span><span class="tok-punc">(</span><span class="tok-str">'networkidle'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-com">// ✅ Good for 95% of use cases</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'textbox'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">'Username'</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">fill</span><span class="tok-punc">(</span><span class="tok-str">'Admin'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'textbox'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">'Password'</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">fill</span><span class="tok-punc">(</span><span class="tok-str">'1234'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">waitForLoadState</span><span class="tok-punc">(</span><span class="tok-str">'networkidle'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'button'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">'login'</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">click</span><span class="tok-punc">(</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">waitForLoadState</span><span class="tok-punc">(</span><span class="tok-str">'networkidle'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> <span class="tok-fn">expect</span><span class="tok-punc">(</span>page<span class="tok-punc">.</span><span class="tok-fn">locator</span><span class="tok-punc">(</span><span class="tok-str">'h1'</span><span class="tok-punc">)</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">toContainText</span><span class="tok-punc">(</span><span class="tok-str">'Vehicles'</span><span class="tok-punc">)</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">goto</span><span class="tok-punc">(</span><span class="tok-str">"/vehicles"</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> <span class="tok-fn">expect</span><span class="tok-punc">(</span>page<span class="tok-punc">.</span><span class="tok-fn">locator</span><span class="tok-punc">(</span><span class="tok-str">'h1'</span><span class="tok-punc">)</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">toContainText</span><span class="tok-punc">(</span><span class="tok-str">'Vehicles'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'button'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">'+ Add Vehicle'</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">click</span><span class="tok-punc">(</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">waitForLoadState</span><span class="tok-punc">(</span><span class="tok-str">'networkidle'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-com">// ✅ Good for 95% of use cases</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByLabel</span><span class="tok-punc">(</span><span class="tok-str">'make'</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">fill</span><span class="tok-punc">(</span><span class="tok-str">'VW'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByLabel</span><span class="tok-punc">(</span><span class="tok-str">'model'</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">fill</span><span class="tok-punc">(</span><span class="tok-str">'GTI'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByLabel</span><span class="tok-punc">(</span><span class="tok-str">'year'</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">fill</span><span class="tok-punc">(</span><span class="tok-str">'2020'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-com">// await page.getByPlaceholder('Username').fill('Admin');</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">waitForLoadState</span><span class="tok-punc">(</span><span class="tok-str">'networkidle'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'button'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">'Save Vehicle'</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">click</span><span class="tok-punc">(</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'button'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">'Logout'</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">click</span><span class="tok-punc">(</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> <span class="tok-fn">expect</span><span class="tok-punc">(</span>page<span class="tok-punc">.</span><span class="tok-fn">locator</span><span class="tok-punc">(</span><span class="tok-str">'h2'</span><span class="tok-punc">)</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">toContainText</span><span class="tok-punc">(</span><span class="tok-str">'Repair Shop Login'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">waitForLoadState</span><span class="tok-punc">(</span><span class="tok-str">'networkidle'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

    <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
<span class="tok-punc">}</span><span class="tok-punc">)</span>`;

const HIGHLIGHTED_CODE_ADDREPAIRJOB = `<span class="tok-kw button button-green-blue">import</span> <span class="tok-punc">{</span> test<span class="tok-punc">,</span> expect <span class="tok-punc">}</span> <span class="tok-kw">from</span> <span class="tok-str">'@playwright/test'</span><span class="tok-punc">;</span>

test<span class="tok-punc">.</span><span class="tok-fn">describe</span><span class="tok-punc">(</span><span class="tok-str">'navigation repair jobs page'</span><span class="tok-punc">,</span> <span class="tok-punc">(</span><span class="tok-punc">)</span> <span class="tok-kw">=&gt;</span> <span class="tok-punc">{</span>
    test<span class="tok-punc">.</span><span class="tok-fn">beforeEach</span><span class="tok-punc">(</span><span class="tok-kw">async</span> <span class="tok-punc">(</span><span class="tok-punc">{</span> page <span class="tok-punc">}</span><span class="tok-punc">)</span> <span class="tok-kw">=&gt;</span> <span class="tok-punc">{</span>
        <span class="tok-com">// Go to the starting url before each test.</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">goto</span><span class="tok-punc">(</span><span class="tok-str">'/'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
    <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

    test<span class="tok-punc">(</span><span class="tok-str">'login page and can add a repair job'</span><span class="tok-punc">,</span> <span class="tok-kw">async</span> <span class="tok-punc">(</span><span class="tok-punc">{</span> page <span class="tok-punc">}</span><span class="tok-punc">)</span> <span class="tok-kw">=&gt;</span> <span class="tok-punc">{</span>

        <span class="tok-kw">await</span> <span class="tok-fn">expect</span><span class="tok-punc">(</span>page<span class="tok-punc">.</span><span class="tok-fn">locator</span><span class="tok-punc">(</span><span class="tok-str">'h1'</span><span class="tok-punc">)</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">toContainText</span><span class="tok-punc">(</span><span class="tok-str">'Repair Shop'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> <span class="tok-fn">expect</span><span class="tok-punc">(</span>page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'link'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">/Log in to get started/</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">toHaveText</span><span class="tok-punc">(</span><span class="tok-str">'Log in to get started'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">waitForLoadState</span><span class="tok-punc">(</span><span class="tok-str">'networkidle'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">click</span><span class="tok-punc">(</span><span class="tok-str">'text=Log in to get started'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">waitForLoadState</span><span class="tok-punc">(</span><span class="tok-str">'networkidle'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'textbox'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">'Username'</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">fill</span><span class="tok-punc">(</span><span class="tok-str">'Admin'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'textbox'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">'Password'</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">fill</span><span class="tok-punc">(</span><span class="tok-str">'1234'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">waitForLoadState</span><span class="tok-punc">(</span><span class="tok-str">'networkidle'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'button'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">'login'</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">click</span><span class="tok-punc">(</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">waitForLoadState</span><span class="tok-punc">(</span><span class="tok-str">'networkidle'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> <span class="tok-fn">expect</span><span class="tok-punc">(</span>page<span class="tok-punc">.</span><span class="tok-fn">locator</span><span class="tok-punc">(</span><span class="tok-str">'h1'</span><span class="tok-punc">)</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">toContainText</span><span class="tok-punc">(</span><span class="tok-str">'Vehicles'</span><span class="tok-punc">)</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">goto</span><span class="tok-punc">(</span><span class="tok-str">"/repair-jobs"</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> <span class="tok-fn">expect</span><span class="tok-punc">(</span>page<span class="tok-punc">.</span><span class="tok-fn">locator</span><span class="tok-punc">(</span><span class="tok-str">'h1'</span><span class="tok-punc">)</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">toContainText</span><span class="tok-punc">(</span><span class="tok-str">'Vehicle Repairs'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'button'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">'+ Add Repair Job'</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">click</span><span class="tok-punc">(</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-com">//await page.waitForLoadState('networkidle');</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByPlaceholder</span><span class="tok-punc">(</span><span class="tok-str">'e.g. 1, 2, 3…'</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">fill</span><span class="tok-punc">(</span><span class="tok-str">'5'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByLabel</span><span class="tok-punc">(</span><span class="tok-str">'description'</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">fill</span><span class="tok-punc">(</span><span class="tok-str">'fan belt replacement'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByLabel</span><span class="tok-punc">(</span><span class="tok-str">'cost'</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">fill</span><span class="tok-punc">(</span><span class="tok-str">'1999'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-com">// await page.getByPlaceholder('Username').fill('Admin');</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">waitForLoadState</span><span class="tok-punc">(</span><span class="tok-str">'networkidle'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'button'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">'Save Repair Job'</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">click</span><span class="tok-punc">(</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

        <span class="tok-kw">await</span> page<span class="tok-punc">.</span><span class="tok-fn">getByRole</span><span class="tok-punc">(</span><span class="tok-str">'button'</span><span class="tok-punc">,</span> <span class="tok-punc">{</span> name<span class="tok-punc">:</span> <span class="tok-str">'Logout'</span> <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">click</span><span class="tok-punc">(</span><span class="tok-punc">)</span><span class="tok-punc">;</span>
        <span class="tok-kw">await</span> <span class="tok-fn">expect</span><span class="tok-punc">(</span>page<span class="tok-punc">.</span><span class="tok-fn">locator</span><span class="tok-punc">(</span><span class="tok-str">'h2'</span><span class="tok-punc">)</span><span class="tok-punc">)</span><span class="tok-punc">.</span><span class="tok-fn">toContainText</span><span class="tok-punc">(</span><span class="tok-str">'Repair Shop Login'</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

    <span class="tok-punc">}</span><span class="tok-punc">)</span><span class="tok-punc">;</span>

<span class="tok-punc">}</span><span class="tok-punc">)</span>`;

const FILES = [
  { filename: 'landingpage.spec.ts', code: HIGHLIGHTED_CODE_LANDINGPAGE },
  { filename: 'addvehicles.spec.ts', code: HIGHLIGHTED_CODE_ADDVEHICLES },
  { filename: 'addrepairjob.spec.ts', code: HIGHLIGHTED_CODE_ADDREPAIRJOB },
];

const CodePanel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = FILES[activeIndex];

  return (
    <div className={styles.codePanel}>
      <div className={styles.titlebar}>
        <div className={styles.tabs}>
          {FILES.map((file, index) => (
            <button
              key={file.filename}
              type="button"
              className={`${styles.tab} ${styles.button} ${index === activeIndex ? styles.tabActive : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              {file.filename}
            </button>
          ))}
        </div>
        <div className={styles.traffic}>
          <span />
          <span />
          <span />
        </div>
      </div>
      <pre className={styles.pre}>
        <code dangerouslySetInnerHTML={{ __html: active.code }} />
      </pre>
    </div>
  );
};

export default CodePanel;
