$gwx10_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_4 || [];
function gz$gwx10_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'pay-info '],[[2,'?:'],[[7],[3,'isUnusableStatus']],[1,'pay-info-unusable'],[1,'']]])
Z([3,'pay-info-head'])
Z([[7],[3,'ecnyPayInfo']])
Z([[7],[3,'isUnusableStatus']])
Z([[2,'!'],[[7],[3,'isUnusableStatus']]])
Z([3,'bankIndex'])
Z([3,'bank'])
Z([[6],[[7],[3,'ecnyPayInfo']],[3,'banklist']])
Z(z[5])
Z([3,'selectPayTypeFun'])
Z([3,'pay-info-banklist-item'])
Z([[7],[3,'bankIndex']])
Z([[7],[3,'bank']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_4=true;
var x=['./finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_4_1()
var cT=_n('view')
_rz(z,cT,'class',0,e,s,gg)
var oV=_n('view')
_rz(z,oV,'class',1,e,s,gg)
var oX=_n('pay-type-cell')
_rz(z,oX,'payInfo',2,e,s,gg)
_(oV,oX)
var cW=_v()
_(oV,cW)
if(_oz(z,3,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
_(cT,oV)
var hU=_v()
_(cT,hU)
if(_oz(z,4,e,s,gg)){hU.wxVkey=1
var lY=_v()
_(hU,lY)
var aZ=function(e2,t1,b3,gg){
var x5=_mz(z,'view',['bindtap',9,'class',1,'data-index',2],[],e2,t1,gg)
var o6=_n('pay-type-cell')
_rz(z,o6,'payInfo',12,e2,t1,gg)
_(x5,o6)
_(b3,x5)
return b3
}
lY.wxXCkey=4
_2z(z,7,aZ,e,s,gg,lY,'bank','bankIndex','bankIndex')
}
hU.wxXCkey=1
hU.wxXCkey=3
_(r,cT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'] = [$gwx10_XC_4, './finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'] = $gwx10_XC_4( './finance-pay/pages/cashier/components/ecny-pay-type/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/ecny-pay-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/ecny-pay-type/index.js";define("finance-pay/pages/cashier/components/ecny-pay-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/mitt.js")),a=require("../../../../common/monitor.js"),n=e(require("../../../../common/constants.js")),s=n.default.CHANGE_BANKLIST,i=n.default.PAY_TYPE_STATUS;Component({properties:{banklist:{type:Array},selectedBankIndex:{type:Number},payInfo:{type:Object,observer:"getECNYPayInfo"},selected:{type:Boolean}},data:{ecnyPayInfo:{},isUnusableStatus:!1},ready:function(){(0,a.reportMetric)("show_ecny_pay")},methods:{getECNYPayInfo:function(){var e=this.properties.payInfo,t=e.icon,a=e.name,n=e.exceed_desc,s=e.status_info,o=e.status,r=e.pay_type,u=e.banklist,y=s;o===i.exceedLimit&&(y=n);var c=!1,p=t.enable;o!==i.weak&&o!==i.exceedLimit||(p=t.disable,c=!0),this.setUnstableStatus(c),this.setData({ecnyPayInfo:{name:a,iconUrl:p,payInfoDesc:y,payType:r,banklist:u}})},setUnstableStatus:function(e){this.setData({isUnusableStatus:e})},selectPayTypeFun:function(e){this.data.isUnusableStatus||t.default.emit(s,{payType:this.data.ecnyPayInfo.payType,bankIndex:e.currentTarget.dataset.index})}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/ecny-pay-type/index.js'});require("finance-pay/pages/cashier/components/ecny-pay-type/index.js");