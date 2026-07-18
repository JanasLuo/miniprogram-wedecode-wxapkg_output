$gwx3_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_7 || [];
function gz$gwx3_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_7=true;
var x=['./packages/goods-list/@vant/weapp/dist/sticky/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_7_1()
var cGC=_n('slot')
_(r,cGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/sticky/index.wxml'] = [$gwx3_XC_7, './packages/goods-list/@vant/weapp/dist/sticky/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/sticky/index.wxml'] = $gwx3_XC_7( './packages/goods-list/@vant/weapp/dist/sticky/index.wxml' );
	;__wxRoute = "packages/goods-list/@vant/weapp/dist/sticky/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/@vant/weapp/dist/sticky/index.js";define("packages/goods-list/@vant/weapp/dist/sticky/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("AlC/",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"AlC/":function(e,t,r){r.r(t);var o=r("6MKc"),i=r("py6f"),a=r("6S0u");function s(e){var{vanPageScroller:t=[]}=Object(o.c)();t.forEach(t=>{"function"==typeof t&&t(e)})}var l;Object(i.a)({props:{zIndex:{type:Number,value:99},offsetTop:{type:Number,value:0,observer:"onScroll"},disabled:{type:Boolean,observer:"onScroll"},container:{type:null,observer:"onScroll"},scrollTop:{type:null,observer(e){this.onScroll({scrollTop:e})}}},mixins:[(l=function(e){null==this.data.scrollTop&&this.onScroll(e)},Behavior({attached(){var e=Object(o.c)();if(Object(o.g)(e)){var t=l.bind(this),{vanPageScroller:r=[]}=e;Object(a.c)(e.onPageScroll)&&e.onPageScroll!==s&&r.push(e.onPageScroll.bind(e)),r.push(t),e.vanPageScroller=r,e.onPageScroll=s,this._scroller=t}},detached(){var e=Object(o.c)();if(Object(o.g)(e)&&Object(o.g)(e.vanPageScroller)){var{vanPageScroller:t}=e,r=t.findIndex(e=>e===this._scroller);r>-1&&e.vanPageScroller.splice(r,1),this._scroller=void 0}}}))],data:{height:0,fixed:!1,transform:0},mounted(){this.onScroll()},methods:{onScroll(e){var{scrollTop:t}=void 0===e?{}:e,{container:r,offsetTop:i,disabled:s}=this.data;s?this.setDataAfterDiff({fixed:!1,transform:0}):(this.scrollTop=t||this.scrollTop,"function"!=typeof r?Object(o.d)(this,".van-sticky").then(e=>{Object(a.b)(e)&&(e.width||e.height)&&(i>=e.top?(this.setDataAfterDiff({fixed:!0,height:e.height}),this.transform=0):this.setDataAfterDiff({fixed:!1}))}):Promise.all([Object(o.d)(this,".van-sticky"),this.getContainerRect()]).then(e=>{var[t,r]=e;i+t.height>r.height+r.top?this.setDataAfterDiff({fixed:!1,transform:r.height-t.height}):i>=t.top?this.setDataAfterDiff({fixed:!0,height:t.height,transform:0}):this.setDataAfterDiff({fixed:!1,transform:0})}).catch(()=>{}))},setDataAfterDiff(e){wx.nextTick(()=>{var t=Object.keys(e).reduce((t,r)=>(e[r]!==this.data[r]&&(t[r]=e[r]),t),{});Object.keys(t).length>0&&this.setData(t),this.$emit("scroll",{scrollTop:this.scrollTop,isFixed:e.fixed||this.data.fixed})})},getContainerRect(){var e=this.data.container();return e?new Promise(t=>e.boundingClientRect(t).exec()):Promise.reject(new Error("not found container"))}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/@vant/weapp/dist/sticky/index.js'});require("packages/goods-list/@vant/weapp/dist/sticky/index.js");