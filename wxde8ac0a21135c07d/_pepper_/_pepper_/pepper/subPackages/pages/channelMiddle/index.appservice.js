$gwx46_XC_152=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_152 || [];
function gz$gwx46_XC_152_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_152_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_152_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_152_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mp-list'])
Z([[7],[3,'errorText']])
Z([[2,'!'],[[2,'!'],[[7],[3,'errorText']]]])
Z([[7],[3,'loading']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_152_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_152_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_152=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_152=true;
var x=['./pepper/subPackages/pages/channelMiddle/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_152_1()
var hQXC=_mz(z,'mpPage',['class',0,'errorText',1,'isError',1,'isLoading',2,'isReset',3],[],e,s,gg)
_(r,hQXC)
var oRXC=_n('weapp-comp-privacy')
_(r,oRXC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_152";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_152();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/subPackages/pages/channelMiddle/index.wxml'] = [$gwx46_XC_152, './pepper/subPackages/pages/channelMiddle/index.wxml'];else __wxAppCode__['pepper/subPackages/pages/channelMiddle/index.wxml'] = $gwx46_XC_152( './pepper/subPackages/pages/channelMiddle/index.wxml' );
	;__wxRoute = "pepper/subPackages/pages/channelMiddle/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/subPackages/pages/channelMiddle/index.js";define("pepper/subPackages/pages/channelMiddle/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../services/statistics/owl/index"),n=require("../../../utils/path"),a=require("../../../services/statistics/lx/index"),i=require("../../../utils/pepperGetApp"),o=require("../../apis/eds"),s=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0}),u=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,p=null;(0,a.MetricsPageWrapper)({data:{errorText:"",loading:!0},onLoad:function(e){p=null!=p?p:(0,i.getPepperApp)(),this.gotoPage(e)},gotoPage:function(t){var a=this;return r(e().mark((function r(){var i,s,u,l,d,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,p.login();case 2:if(s=(0,n.getQueryParams)(t),u=s.encrypted_codes,l=s.edsChannelId,e.prev=4,u&&l){e.next=7;break}throw new Error("缺少中间页参数: ".concat(JSON.stringify(s)));case 7:return e.next=9,(0,o.getChannelConsumeJumpUrl)({encryptedCode:u,edsChannelId:l});case 9:if(!(null==(d=e.sent)?void 0:d.jumpUrl)){e.next=14;break}a.jumpToPage(d.jumpUrl),e.next=15;break;case 14:throw new Error("跳转地址为空");case 15:a.setData({loading:!1}),e.next=23;break;case 18:e.prev=18,e.t0=e.catch(4),c="订单查询异常，请返回重试",8984===(null===e.t0||void 0===e.t0?void 0:e.t0.errorNo)?c=(null===(i=null===e.t0||void 0===e.t0?void 0:e.t0.data)||void 0===i?void 0:i.msg)||c:a.reportError(e.t0),a.setData({loading:!1,errorText:c});case 23:case"end":return e.stop()}}),r,null,[[4,18]])})))()},jumpToPage:function(e){var r=this;s.redirectTo({url:e,fail:function(e){r.setData({errorText:"订单查询异常，请返回重试"}),r.reportError(e)}})},reportError:function(e){t.OwlReport.errorReport({name:"MiddlePage Error",error:e,level:null===t.LEVEL||void 0===t.LEVEL?void 0:t.LEVEL.ERROR})}},u);
},{isPage:true,isComponent:true,currentFile:'pepper/subPackages/pages/channelMiddle/index.js'});require("pepper/subPackages/pages/channelMiddle/index.js");