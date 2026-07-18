$gwx_XC_107=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_107 || [];
function gz$gwx_XC_107_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_107_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_107_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_107_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z(z[1])
Z([3,'danmaku'])
Z([[9],[[9],[[8],'source',[[8],'en',[1,'initDanmakuSource']]],[[8],'init',[[8],'en',[1,'onDanmakuInit']]]],[[8],'playChange',[[8],'en',[1,'onDanmakuPlayChange']]]])
Z([[7],[3,'minCount']])
Z([[7],[3,'offsetTop']])
Z([[7],[3,'opt']])
Z([[7],[3,'source']])
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_107_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_107_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_107=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_107=true;
var x=['./ext-tee-wsc-goods/extensions/image-block/widgets/danmaku/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_107_1()
var aJ5=_mz(z,'a',['bind:_init',0,'bind:init',1,'bind:play-change',1,'bind:source',2,'data-ref',3,'data-t',4,'minCount',5,'offsetTop',6,'opt',7,'source',8,'visible',9],[],e,s,gg)
_(r,aJ5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_107";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_107();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ext-tee-wsc-goods/extensions/image-block/widgets/danmaku/rt/index.wxml'] = [$gwx_XC_107, './ext-tee-wsc-goods/extensions/image-block/widgets/danmaku/rt/index.wxml'];else __wxAppCode__['ext-tee-wsc-goods/extensions/image-block/widgets/danmaku/rt/index.wxml'] = $gwx_XC_107( './ext-tee-wsc-goods/extensions/image-block/widgets/danmaku/rt/index.wxml' );
	;__wxRoute = "ext-tee-wsc-goods/extensions/image-block/widgets/danmaku/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="ext-tee-wsc-goods/extensions/image-block/widgets/danmaku/rt/index.js";define("ext-tee-wsc-goods/extensions/image-block/widgets/danmaku/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("9a+E",Object.assign({},require("~/v.js").modules,{"9a+E":function(e,t,a){a.r(t);var r={props:{visible:{type:Boolean,default:!1},offsetTop:{type:Number,default:0},minCount:{type:Number,default:6},opt:{type:Object,default:()=>({})},source:{type:Array,default:()=>[]}},created(){this.ctx.process.define("handleDanmakuRefresh",this.refresh.bind(this))},methods:{initDanmakuSource(e){this.$emit("source",{source:e})},onDanmakuInit(){this.$emit("init")},onDanmakuPlayChange(e){this.$emit("play-change",{playing:e})},refresh(){this.$refs.danmaku.refresh()}},ud:!0},s=a("9ZMt");t.default=s.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'ext-tee-wsc-goods/extensions/image-block/widgets/danmaku/rt/index.js'});require("ext-tee-wsc-goods/extensions/image-block/widgets/danmaku/rt/index.js");