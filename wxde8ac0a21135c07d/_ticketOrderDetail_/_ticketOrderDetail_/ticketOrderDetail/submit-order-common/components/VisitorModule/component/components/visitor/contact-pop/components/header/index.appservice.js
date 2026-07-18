$gwx79_XC_150=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_150 || [];
function gz$gwx79_XC_150_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_150_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_150_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_150_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-80']])
Z([3,'_e0'])
Z([[2,'?:'],[[7],[3,'_d5']],[1,'a0'],[1,'aZ']])
Z([3,'scaleToFill'])
Z([3,'stretch'])
Z([[7],[3,'_d0']])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_150_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_150_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_150=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_150=true;
var x=['./ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_150_1()
var oVJB=_v()
_(r,oVJB)
if(_oz(z,0,e,s,gg)){oVJB.wxVkey=1
var fWJB=_mz(z,'_hfe_max-image',['__tagId',1,'bindonClick',1,'className',2,'mode',3,'resizeMode',4,'source',5],[],e,s,gg)
_(oVJB,fWJB)
}
oVJB.wxXCkey=1
oVJB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_150";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_150();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/header/index.wxml'] = [$gwx79_XC_150, './ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/header/index.wxml'];else __wxAppCode__['ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/header/index.wxml'] = $gwx79_XC_150( './ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/header/index.wxml' );
	;__wxRoute = "ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/header/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/header/index.js";define("ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/header/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../../npm/@max/jsx2mp-runtime_1.0.14");Component((0,e.createComponent)((function(e){var t=e.title,a=e.isCareFont,n=e.leftCount,c=e.totalCount,o=e.crowdName,d=n===c?"需选择 ":"还需选择 ",s=o?"".concat(n>0?" 位":"").concat(o):"".concat(n>0?" 位":"");this._updateChildProps("80",{className:a?"a0":"aZ",mode:"scaleToFill",source:{uri:a?"https://p0.meituan.net/travelcube/c02066800a943cadccd0ab8e0d7ecbe92405.png":"https://p1.meituan.net/travelcube/4fb7f913765e8eaf989b7087853f28471419.png"},resizeMode:"stretch",onClick:e.onClose}),this._updateData({_d0:{uri:a?"https://p0.meituan.net/travelcube/c02066800a943cadccd0ab8e0d7ecbe92405.png":"https://p1.meituan.net/travelcube/4fb7f913765e8eaf989b7087853f28471419.png"},_d1:["aU",a?"aV":""],_d2:Boolean(t),_d3:["a1",a?"a3":""],_d4:t,_d5:a,_d6:e,_d7:s,_d8:d,_d9:["aX",a?"aY":""]}),this._updateMethods({_e0:e.onClose})}),{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/header/index.js'});require("ticketOrderDetail/submit-order-common/components/VisitorModule/component/components/visitor/contact-pop/components/header/index.js");