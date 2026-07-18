$gwx30_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_43 || [];
function gz$gwx30_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_43=true;
var x=['./pages/async-packages/common-comps/components/waterfall/waterfall-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_43_1()
var cUJ=_n('slot')
_(r,cUJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/async-packages/common-comps/components/waterfall/waterfall-item.wxml'] = [$gwx30_XC_43, './pages/async-packages/common-comps/components/waterfall/waterfall-item.wxml'];else __wxAppCode__['pages/async-packages/common-comps/components/waterfall/waterfall-item.wxml'] = $gwx30_XC_43( './pages/async-packages/common-comps/components/waterfall/waterfall-item.wxml' );
	;__wxRoute = "pages/async-packages/common-comps/components/waterfall/waterfall-item";__wxRouteBegin = true;__wxAppCurrentFile__="pages/async-packages/common-comps/components/waterfall/waterfall-item.js";define("pages/async-packages/common-comps/components/waterfall/waterfall-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../../utils/util.js"),n=require("./utils.js");Component({relations:t({},"./waterfall",{type:"parent"}),properties:{observerThresholds:{type:Array,value:[.1]},options:{type:Object,value:{render:null}}},data:{width:0,top:0,left:0,effect:"",duration:0},lifetimes:{attached:function(){var t=this,n=this.properties.observerThresholds,i=(0,r.usePromise)(),o=e(i,2),s=o[0],a=o[1];this.itemSelector=".waterfall-item",this.readyPromiseResolver=a,this.onReady=function(){return s},this.onSlotIntoView=function(){return t.watchSlotIntoView(n)}},ready:function(){this.readyPromiseResolver(),this.triggerEvent("ready",{})}},methods:{layout:function(t){var n=(0,r.usePromise)(),i=e(n,2),o=i[0],s=i[1],a=t.width,u=t.top,c=t.left;return this.setData({width:a,top:u,left:c},s),o},effect:function(t,n){var i=this;return this.onSlotIntoView().then((function(){var o=(0,r.usePromise)(),s=e(o,2),a=s[0],u=s[1],c=i.getEffectName(t),l="animate-none"===c?0:i.getEffectDuration(n);return i.setData({effect:c,duration:l},u),a}))},getEffectName:function(e){return"animate-".concat(["none","fadeIn","moveUp","scaleUp","flip","popUp"].includes(e)?e:"moveUp")},getEffectDuration:function(t){var r=(0,n.formatDuration)(t,.4,.7),i=e(r,2),o=i[0],s=i[1];return Math.abs(s-o)<=Number.EPSILON?o:(Math.random()*(s-o)+o).toFixed(6)},getSlotRect:function(){var e=this,t=(this.properties.options||{}).render;return this.onReady().then(t).then((function(){return(0,n.getNodeRect)(e.itemSelector,e)})).catch((function(){return{width:0,height:0}}))},watchSlotIntoView:function(t){var n=(0,r.usePromise)(),i=e(n,2),o=i[0],s=i[1],a=this.createIntersectionObserver({thresholds:t||[.1]});return a.relativeToViewport(),a.observe(this.itemSelector,(function(e){s(e.boundingClientRect||{})})),o.then((function(e){return a.disconnect(),a=null,e}))}}});
},{isPage:false,isComponent:true,currentFile:'pages/async-packages/common-comps/components/waterfall/waterfall-item.js'});require("pages/async-packages/common-comps/components/waterfall/waterfall-item.js");