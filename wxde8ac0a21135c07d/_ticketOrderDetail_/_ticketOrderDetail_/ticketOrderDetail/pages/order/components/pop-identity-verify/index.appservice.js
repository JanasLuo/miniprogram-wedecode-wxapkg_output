$gwx79_XC_107=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_107 || [];
function gz$gwx79_XC_107_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_107_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_107_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_107_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'identity-dialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_107_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_107_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_107=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_107=true;
var x=['./ticketOrderDetail/pages/order/components/pop-identity-verify/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_107_1()
var oH3=_n('dialog')
_rz(z,oH3,'id',0,e,s,gg)
_(r,oH3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_107";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_107();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/pages/order/components/pop-identity-verify/index.wxml'] = [$gwx79_XC_107, './ticketOrderDetail/pages/order/components/pop-identity-verify/index.wxml'];else __wxAppCode__['ticketOrderDetail/pages/order/components/pop-identity-verify/index.wxml'] = $gwx79_XC_107( './ticketOrderDetail/pages/order/components/pop-identity-verify/index.wxml' );
	;__wxRoute = "ticketOrderDetail/pages/order/components/pop-identity-verify/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/pages/order/components/pop-identity-verify/index.js";define("ticketOrderDetail/pages/order/components/pop-identity-verify/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../components/native-com/dialog/dialog"))&&e.__esModule?e:{default:e},n=require("../../../../common/utils/formatter"),r=require("./mge");Component({properties:{isCareFont:{type:Boolean,value:!1}},data:{names:"",identities:[]},methods:{show:function(e){var i={type:"confirm"},o=(e||[]).filter((function(e){return e.name&&Object.keys(e.credentials||{}).length})).map((function(e){var t=Object.keys(e.credentials)[0];return e.credentialType=t,e.credentialValue="0"===t?(0,n.ChineseIDCard)(e.credentials[t]):e.credentials[t],e}));if(!(null==e?void 0:e.length))return Promise.resolve(i);var a=o.map((function(e){return e.name})).join("、");return this.setData({names:a,identities:o}),(0,r.reportDialogMv)({tourist_num:o.length}),t.default.alert({selector:"#identity-dialog",context:this,isCareFont:this.data.isCareFont,design:"mtdesign",title:"温馨提示",cancelText:"确认无误",confirmText:"返回修改",customScrollContainerStyle:"background-color: #F4F4F4;border-radius: 12rpx;"}).then((function(){return(0,r.reportDialogMc)({button_name:"返回修改",tourist_num:o.length}),i.type="modify",i})).catch((function(){return(0,r.reportDialogMc)({button_name:"确认无误",tourist_num:o.length}),i}))}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/pages/order/components/pop-identity-verify/index.js'});require("ticketOrderDetail/pages/order/components/pop-identity-verify/index.js");