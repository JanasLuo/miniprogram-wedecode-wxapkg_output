$gwx22_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_59 || [];
function gz$gwx22_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isWxvideoOrder']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'padding']])
Z([[8],'tap',[[8],'en',[1,'openPopup']]])
Z([1,true])
Z([[6],[[7],[3,'lifeCycle']],[3,'label']])
Z([3,'yz-guarantee__value'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_59=true;
var x=['./packages/trade-buy/rt/assets-tee-extensions-guarantee-freight-bar-local/rt/YzGuarantee.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_59_1()
var l5P=_v()
_(r,l5P)
if(_oz(z,0,e,s,gg)){l5P.wxVkey=1
var a6P=_mz(z,'a',['bind:_init',1,'bind:tap',1,'customStyle',2,'data-t',3,'isLink',4,'value',5,'valueClass',6],[],e,s,gg)
_(l5P,a6P)
}
l5P.wxXCkey=1
l5P.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-buy/rt/assets-tee-extensions-guarantee-freight-bar-local/rt/YzGuarantee.wxml'] = [$gwx22_XC_59, './packages/trade-buy/rt/assets-tee-extensions-guarantee-freight-bar-local/rt/YzGuarantee.wxml'];else __wxAppCode__['packages/trade-buy/rt/assets-tee-extensions-guarantee-freight-bar-local/rt/YzGuarantee.wxml'] = $gwx22_XC_59( './packages/trade-buy/rt/assets-tee-extensions-guarantee-freight-bar-local/rt/YzGuarantee.wxml' );
	;__wxRoute = "packages/trade-buy/rt/assets-tee-extensions-guarantee-freight-bar-local/rt/YzGuarantee";__wxRouteBegin = true;__wxAppCurrentFile__="packages/trade-buy/rt/assets-tee-extensions-guarantee-freight-bar-local/rt/YzGuarantee.js";define("packages/trade-buy/rt/assets-tee-extensions-guarantee-freight-bar-local/rt/YzGuarantee.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("tJ9R",Object.assign({},require("~/v.js").modules,{tJ9R:function(e,t,r){r.r(t);var n={props:{kdtId:{type:Number,required:!0},orderNo:String,lifeCycle:Object,orderCreateTime:{type:Number,default:0},mainSupportContent:{type:Array,required:!1,default:()=>[]},hasPaid:Boolean,padding:null,orderExtra:Object},data:()=>({logoAddYouzan:!1}),computed:{logo(){var e,t,r;return this.logoAddYouzan?"//b.yzcdn.cn/guarantee/youzan-fangxin-green.png":(null==(e=this.docs)||null==(t=e.icon)||null==(r=t.logo)?void 0:r.iconShortTextGreen)||"//b.yzcdn.cn/security/fangxin-green.svg"},isWxvideoOrder(){var e={};try{var t;return"TRADE_COMPONENT_3_0"===(e=JSON.parse((null==(t=this.orderExtra)?void 0:t.BIZ_ORDER_ATTRIBUTE)||"{}")).WX_CHANNELS_COMPONENT_VERSION||"WX_VIDEO_XIAO_DIAN"===e.MULTI_PLAT_OUT_CHANNEL}catch(e){return!1}}},mounted(){this.abtest()},methods:{openPopup(){this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"click_gurantee",en:"点击有赞担保"}),this.$emit("open"),this.$emit("fetch-doc")},abtest(){}},ud:!0},o=r("9ZMt");t.default=o.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/trade-buy/rt/assets-tee-extensions-guarantee-freight-bar-local/rt/YzGuarantee.js'});require("packages/trade-buy/rt/assets-tee-extensions-guarantee-freight-bar-local/rt/YzGuarantee.js");