$gwx79_XC_146=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_146 || [];
function gz$gwx79_XC_146_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_146_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_146_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_146_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-182']])
Z([3,'不切换'])
Z([3,'切换'])
Z([3,'_e0'])
Z([3,'_e1'])
Z([[7],[3,'_d1']])
Z([3,'证件号有误'])
Z([[7],[3,'_d0']])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_146_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_146_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_146=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_146=true;
var x=['./ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/common/suggestModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_146_1()
var bUHB=_v()
_(r,bUHB)
if(_oz(z,0,e,s,gg)){bUHB.wxVkey=1
var oVHB=_mz(z,'_max_leez-modal',['__tagId',1,'cancelBtnTxt',1,'confirmBtnTxt',2,'onCancelPress',3,'onConfirmPress',4,'theme',5,'title',6,'visible',7],[],e,s,gg)
_(bUHB,oVHB)
}
bUHB.wxXCkey=1
bUHB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_146";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_146();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/common/suggestModal/index.wxml'] = [$gwx79_XC_146, './ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/common/suggestModal/index.wxml'];else __wxAppCode__['ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/common/suggestModal/index.wxml'] = $gwx79_XC_146( './ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/common/suggestModal/index.wxml' );
	;__wxRoute = "ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/common/suggestModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/common/suggestModal/index.js";define("ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/common/suggestModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../npm/@max/jsx2mp-runtime_1.0.14");Component((0,e.createComponent)((function(e){var t=e.visible,n=e.certSuggestData,o=e.onCancelPress,r=e.onConfirmPress;this._updateChildProps("182",{title:"证件号有误",visible:t,cancelBtnTxt:"不切换",confirmBtnTxt:"切换",onCancelPress:o,onConfirmPress:r,theme:{container:{button:{confirm:{theme:{primary:{bgColor:"#FFC300",textColor:"#222"}}}}}}}),this._updateData({_d0:t,_d1:{container:{button:{confirm:{theme:{primary:{bgColor:"#FFC300",textColor:"#222"}}}}}},_d2:null==n,_d3:void 0,_d4:n}),this._updateMethods({_e0:o,_e1:r})}),{events:["_e0","_e1"]}));
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/common/suggestModal/index.js'});require("ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/common/suggestModal/index.js");