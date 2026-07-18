$gwx58_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_17 || [];
function gz$gwx58_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_17=true;
var x=['./packages/async-main/@vant/weapp/dist/picker-column/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/@vant/weapp/dist/picker-column/index.wxml'] = [$gwx58_XC_17, './packages/async-main/@vant/weapp/dist/picker-column/index.wxml'];else __wxAppCode__['packages/async-main/@vant/weapp/dist/picker-column/index.wxml'] = $gwx58_XC_17( './packages/async-main/@vant/weapp/dist/picker-column/index.wxml' );
	;__wxRoute = "packages/async-main/@vant/weapp/dist/picker-column/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/@vant/weapp/dist/picker-column/index.js";define("packages/async-main/@vant/weapp/dist/picker-column/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("TLXg",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{TLXg:function(t,e,s){s.r(e);var i=s("py6f"),a=s("6MKc"),r=s("6S0u");Object(i.a)({classes:["active-class"],props:{valueKey:String,className:String,itemHeight:Number,visibleItemCount:Number,initialOptions:{type:Array,value:[]},defaultIndex:{type:Number,value:0,observer(t){this.setIndex(t)}}},data:{startY:0,offset:0,duration:0,startOffset:0,options:[],currentIndex:0},created(){var{defaultIndex:t,initialOptions:e}=this.data;this.set({currentIndex:t,options:e}).then(()=>{this.setIndex(t)})},methods:{getCount(){return this.data.options.length},onTouchStart(t){this.setData({startY:t.touches[0].clientY,startOffset:this.data.offset,duration:0})},onTouchMove(t){var{data:e}=this,s=t.touches[0].clientY-e.startY;this.setData({offset:Object(a.l)(e.startOffset+s,-this.getCount()*e.itemHeight,e.itemHeight)})},onTouchEnd(){var{data:t}=this;if(t.offset!==t.startOffset){this.setData({duration:200});var e=Object(a.l)(Math.round(-t.offset/t.itemHeight),0,this.getCount()-1);this.setIndex(e,!0)}},onClickItem(t){var{index:e}=t.currentTarget.dataset;this.setIndex(e,!0)},adjustIndex(t){for(var{data:e}=this,s=this.getCount(),i=t=Object(a.l)(t,0,s);i<s;i++)if(!this.isDisabled(e.options[i]))return i;for(var r=t-1;r>=0;r--)if(!this.isDisabled(e.options[r]))return r},isDisabled:t=>Object(r.f)(t)&&t.disabled,getOptionText(t){var{data:e}=this;return Object(r.f)(t)&&e.valueKey in t?t[e.valueKey]:t},setIndex(t,e){var{data:s}=this,i=-(t=this.adjustIndex(t)||0)*s.itemHeight;return t!==s.currentIndex?this.set({offset:i,currentIndex:t}).then(()=>{e&&this.$emit("change",t)}):this.set({offset:i})},setValue(t){for(var{options:e}=this.data,s=0;s<e.length;s++)if(this.getOptionText(e[s])===t)return this.setIndex(s);return Promise.resolve()},getValue(){var{data:t}=this;return t.options[t.currentIndex]}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/@vant/weapp/dist/picker-column/index.js'});require("packages/async-main/@vant/weapp/dist/picker-column/index.js");