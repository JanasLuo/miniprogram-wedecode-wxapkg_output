$gwx78_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_0 || [];
function gz$gwx78_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTap'])
Z([a,[3,'biz-order__button '],[[2,'?:'],[[7],[3,'disabled']],[1,'disabled'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isCareFont']],[1,'careful'],[1,'normal']]])
Z([3,'desc'])
Z([[7],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_0=true;
var x=['./ticket/components/biz/order/button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_0_1()
var cW=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oX=_n('text')
_rz(z,oX,'class',2,e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,3,e,s,gg)){lY.wxVkey=1
}
else{lY.wxVkey=2
var aZ=_n('slot')
_(lY,aZ)
}
lY.wxXCkey=1
_(cW,oX)
_(r,cW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/biz/order/button/index.wxml'] = [$gwx78_XC_0, './ticket/components/biz/order/button/index.wxml'];else __wxAppCode__['ticket/components/biz/order/button/index.wxml'] = $gwx78_XC_0( './ticket/components/biz/order/button/index.wxml' );
	;__wxRoute = "ticket/components/biz/order/button/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/biz/order/button/index.js";define("ticket/components/biz/order/button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../common/WXAPI"))&&e.__esModule?e:{default:e};var o="order";Component({properties:{disabled:{type:Boolean,value:!1},nonClickTips:{type:String,value:""},isCareFont:{type:Boolean,value:!1},text:{type:String,value:""}},methods:{showToast:function(e){t.default.showToast({title:e})},onTap:function(e){var t=this.properties,i=t.disabled,s=t.nonClickTips;i?s&&this.showToast(s):this.triggerEvent(o,e)}}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/biz/order/button/index.js'});require("ticket/components/biz/order/button/index.js");