$gwx58_XC_111=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_111 || [];
function gz$gwx58_XC_111_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_111_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_111_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_111_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'animated']],[[7],[3,'inited']]])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_111_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_111_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_111=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_111=true;
var x=['./packages/async-main/vant-weapp/dist/tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_111_1()
var c4Z=_v()
_(r,c4Z)
if(_oz(z,0,e,s,gg)){c4Z.wxVkey=1
var h5Z=_n('slot')
_(c4Z,h5Z)
}
c4Z.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_111";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_111();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/vant-weapp/dist/tab/index.wxml'] = [$gwx58_XC_111, './packages/async-main/vant-weapp/dist/tab/index.wxml'];else __wxAppCode__['packages/async-main/vant-weapp/dist/tab/index.wxml'] = $gwx58_XC_111( './packages/async-main/vant-weapp/dist/tab/index.wxml' );
	;__wxRoute = "packages/async-main/vant-weapp/dist/tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/vant-weapp/dist/tab/index.js";define("packages/async-main/vant-weapp/dist/tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("HRQD",{HRQD:function(e,t,s){s.r(t);var a=s("wwdI");Object(a.a)({relation:{name:"tabs",type:"ancestor"},props:{dot:Boolean,info:null,title:String,disabled:Boolean,titleStyle:String},data:{width:null,inited:!1,active:!1,animated:!1},watch:{title:"update",disabled:"update",dot:"update",info:"update",titleStyle:"update"},methods:{update(){var e=this.getRelationNodes("../tabs/index")[0];e&&e.updateTabs()}}})},wwdI:function(e,t,s){s.d(t,"a",function(){return n});var a=Behavior({methods:{$emit(){this.triggerEvent(...arguments)},getRect(e,t){return new Promise(s=>{wx.createSelectorQuery().in(this)[t?"selectAll":"select"](e).boundingClientRect(e=>{t&&Array.isArray(e)&&e.length&&s(e),!t&&e&&s(e)}).exec()})}}});function r(e,t){return new Promise(s=>{e.setData(t,s)})}var i=Behavior({created(){if(this.$options){var e={},{computed:t}=this.$options(),s=Object.keys(t);this.calcComputed=()=>{var a={};return s.forEach(s=>{var r=t[s].call(this);e[s]!==r&&(e[s]=r,a[s]=r)}),a}}},attached(){this.set()},methods:{set(e,t){var s=[];return e&&s.push(r(this,e)),this.calcComputed&&s.push(r(this,this.calcComputed())),Promise.all(s).then(e=>(t&&"function"==typeof t&&t.call(this),e))}}});function o(e,t){var{watch:s,computed:a}=e;if(t.behaviors.push(i),s){var r=t.properties||{};Object.keys(s).forEach(e=>{if(e in r){var t=r[e];null!==t&&"type"in t||(t={type:t}),t.observer=s[e],r[e]=t}}),t.properties=r}a&&(t.methods=t.methods||{},t.methods.$options=()=>e,t.properties&&function(e){e&&Object.keys(e).forEach(t=>{var s=e[t];null!==s&&"type"in s||(s={type:s});var{observer:a}=s;s.observer=function(){if(a){"string"==typeof a&&(a=this[a]);for(var e=arguments.length,t=new Array(e),s=0;s<e;s++)t[s]=arguments[s];a.apply(this,t)}this.set()},e[t]=s})}(t.properties))}function n(e){void 0===e&&(e={});var t,s,r,i={};t=e,s=i,r={data:"data",props:"properties",mixins:"behaviors",methods:"methods",beforeCreate:"created",created:"attached",mounted:"ready",relations:"relations",destroyed:"detached",classes:"externalClasses"},Object.keys(r).forEach(e=>{t[e]&&(s[r[e]]=t[e])});var{relation:n}=e;n&&(i.relations=Object.assign(i.relations||{},{["../"+n.name+"/index"]:n})),i.externalClasses=i.externalClasses||[],i.externalClasses.push("custom-class"),i.behaviors=i.behaviors||[],i.behaviors.push(a),e.field&&i.behaviors.push("wx://form-field"),i.options={multipleSlots:!0,addGlobalClass:!0},o(e,i),Component(i)}}});
},{isPage:false,isComponent:true,currentFile:'packages/async-main/vant-weapp/dist/tab/index.js'});require("packages/async-main/vant-weapp/dist/tab/index.js");