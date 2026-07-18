$gwx63_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_18 || [];
function gz$gwx63_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'c0cd9b '],[[7],[3,'customClass']]])
Z([[7],[3,'selectorId']])
Z([a,[3,'top:'],[[2,'+'],[[7],[3,'top']],[1,'px']],[3,'; left:'],[[2,'+'],[[7],[3,'left']],[1,'px']]])
Z([3,'header'])
Z([[7],[3,'useContentSlot']])
Z([3,'content'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_18=true;
var x=['./packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_18_1()
var aJC=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var eLC=_n('slot')
_rz(z,eLC,'name',3,e,s,gg)
_(aJC,eLC)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,4,e,s,gg)){tKC.wxVkey=1
var bMC=_n('slot')
_rz(z,bMC,'name',5,e,s,gg)
_(tKC,bMC)
}
else{tKC.wxVkey=2
}
tKC.wxXCkey=1
_(r,aJC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml'] = [$gwx63_XC_18, './packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml'] = $gwx63_XC_18( './packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/danmaku/danmaku-item/base";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.js";define("packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("/mg8",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{"/mg8":function(t,e,i){i.r(e);var s={name:"DanmakuBaseItem",mixins:[i("S0oj").a],props:{useContentSlot:{type:Boolean,default:!1},offsetWidth:{type:Number,default:0}},computed:{selectorId(){return"danmaku_item_"+this.bulletKey}},mounted(){var t=this.$watch("isPlaying",()=>{this.update().then(()=>{t(),t=null}).catch(()=>{})},{immediate:!0})},methods:{update(){return this.$_isUpdating?Promise.reject(0):(this.$_isUpdating=!0,this.getRect().then(t=>{var{width:e}=t;return this.updateBullet({key:this.bulletKey,bullet:{width:e}}),this.$_isUpdating=!1,!0}).catch(t=>{throw this.$_isUpdating=!1,t}))},getRect(){return new Promise((t,e)=>{setTimeout(()=>{this.createSelectorQuery().select("#"+this.selectorId).boundingClientRect(i=>{var s=null==i?void 0:i.width;s?t(s):e(0)}).exec()},140)}).then(t=>({width:t+this.offsetWidth}))}},ud:!0},r=i("9ZMt");e.default=r.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.js'});require("packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.js");