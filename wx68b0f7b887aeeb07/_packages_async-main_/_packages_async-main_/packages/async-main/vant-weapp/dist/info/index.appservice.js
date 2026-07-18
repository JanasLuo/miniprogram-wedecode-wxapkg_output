$gwx58_XC_110=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_110 || [];
function gz$gwx58_XC_110_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_110_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_110_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_110_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!=='],[[7],[3,'info']],[1,null]],[[2,'!=='],[[7],[3,'info']],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_110_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_110_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_110=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_110=true;
var x=['./packages/async-main/vant-weapp/dist/info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_110_1()
var o2Z=_v()
_(r,o2Z)
if(_oz(z,0,e,s,gg)){o2Z.wxVkey=1
}
o2Z.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_110";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_110();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/vant-weapp/dist/info/index.wxml'] = [$gwx58_XC_110, './packages/async-main/vant-weapp/dist/info/index.wxml'];else __wxAppCode__['packages/async-main/vant-weapp/dist/info/index.wxml'] = $gwx58_XC_110( './packages/async-main/vant-weapp/dist/info/index.wxml' );
	;__wxRoute = "packages/async-main/vant-weapp/dist/info/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/vant-weapp/dist/info/index.js";define("packages/async-main/vant-weapp/dist/info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("NvzT",{NvzT:function(e,t,r){r.r(t);var s=r("wwdI");Object(s.a)({props:{info:null,customStyle:String}})},wwdI:function(e,t,r){r.d(t,"a",function(){return n});var s=Behavior({methods:{$emit(){this.triggerEvent(...arguments)},getRect(e,t){return new Promise(r=>{wx.createSelectorQuery().in(this)[t?"selectAll":"select"](e).boundingClientRect(e=>{t&&Array.isArray(e)&&e.length&&r(e),!t&&e&&r(e)}).exec()})}}});function a(e,t){return new Promise(r=>{e.setData(t,r)})}var i=Behavior({created(){if(this.$options){var e={},{computed:t}=this.$options(),r=Object.keys(t);this.calcComputed=()=>{var s={};return r.forEach(r=>{var a=t[r].call(this);e[r]!==a&&(e[r]=a,s[r]=a)}),s}}},attached(){this.set()},methods:{set(e,t){var r=[];return e&&r.push(a(this,e)),this.calcComputed&&r.push(a(this,this.calcComputed())),Promise.all(r).then(e=>(t&&"function"==typeof t&&t.call(this),e))}}});function o(e,t){var{watch:r,computed:s}=e;if(t.behaviors.push(i),r){var a=t.properties||{};Object.keys(r).forEach(e=>{if(e in a){var t=a[e];null!==t&&"type"in t||(t={type:t}),t.observer=r[e],a[e]=t}}),t.properties=a}s&&(t.methods=t.methods||{},t.methods.$options=()=>e,t.properties&&function(e){e&&Object.keys(e).forEach(t=>{var r=e[t];null!==r&&"type"in r||(r={type:r});var{observer:s}=r;r.observer=function(){if(s){"string"==typeof s&&(s=this[s]);for(var e=arguments.length,t=new Array(e),r=0;r<e;r++)t[r]=arguments[r];s.apply(this,t)}this.set()},e[t]=r})}(t.properties))}function n(e){void 0===e&&(e={});var t,r,a,i={};t=e,r=i,a={data:"data",props:"properties",mixins:"behaviors",methods:"methods",beforeCreate:"created",created:"attached",mounted:"ready",relations:"relations",destroyed:"detached",classes:"externalClasses"},Object.keys(a).forEach(e=>{t[e]&&(r[a[e]]=t[e])});var{relation:n}=e;n&&(i.relations=Object.assign(i.relations||{},{["../"+n.name+"/index"]:n})),i.externalClasses=i.externalClasses||[],i.externalClasses.push("custom-class"),i.behaviors=i.behaviors||[],i.behaviors.push(s),e.field&&i.behaviors.push("wx://form-field"),i.options={multipleSlots:!0,addGlobalClass:!0},o(e,i),Component(i)}}});
},{isPage:false,isComponent:true,currentFile:'packages/async-main/vant-weapp/dist/info/index.js'});require("packages/async-main/vant-weapp/dist/info/index.js");