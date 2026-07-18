$gwx8_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_40 || [];
function gz$gwx8_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'followStatus']]])
Z([[2,'!'],[[7],[3,'customUi']]])
Z([3,'showModal'])
Z([[7],[3,'isShowModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_40=true;
var x=['./modules/me/pages/orderdetail/movecar/components/official-account/official-account.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_40_1()
var hEJ=_v()
_(r,hEJ)
if(_oz(z,0,e,s,gg)){hEJ.wxVkey=1
var oFJ=_v()
_(hEJ,oFJ)
if(_oz(z,1,e,s,gg)){oFJ.wxVkey=1
}
else{oFJ.wxVkey=2
var oHJ=_n('slot')
_rz(z,oHJ,'bindtap',2,e,s,gg)
_(oFJ,oHJ)
}
var cGJ=_v()
_(hEJ,cGJ)
if(_oz(z,3,e,s,gg)){cGJ.wxVkey=1
}
oFJ.wxXCkey=1
cGJ.wxXCkey=1
}
hEJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/movecar/components/official-account/official-account.wxml'] = [$gwx8_XC_40, './modules/me/pages/orderdetail/movecar/components/official-account/official-account.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/movecar/components/official-account/official-account.wxml'] = $gwx8_XC_40( './modules/me/pages/orderdetail/movecar/components/official-account/official-account.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/movecar/components/official-account/official-account";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/movecar/components/official-account/official-account.js";define("modules/me/pages/orderdetail/movecar/components/official-account/official-account.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../../../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},a=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../../../../@babel/runtime/helpers/objectSpread2");var n=getApp({allowDefault:!0}),r=n.tms.createRequest({withAuth:!0}),i=n.tms.getReporter(),s=n.tms.getLogManager(),c=n.tms.getEnvInfo().client;Component({properties:{page:{type:String,value:""},sendNum:{type:Number,value:6},customUi:{type:Boolean,value:!1}},data:{isIPX:n.tms.isIPX(),isShowModal:!1,followStatus:!0,init:!0,appName:"mycar"===c?"我的车":"出行服务",logoUrl:"https://static.img.tai.qq.com/mp/movecar/".concat("mycar"===c?"mycar":"sinan","-logo.png"),officalImg:"https://static.img.tai.qq.com/mp/marketing/images/".concat("mycar"===c?"official_content_without_num.png":"official_content_without_sinan.png")},pageLifetimes:{show:function(){!0!==this.data.init&&this.checkFollowStatus()}},created:function(){this.checkFollowStatus()},methods:{showModal:function(){this.setData({isShowModal:!0}),i.report({14:"5",26:"K",27:"K017",39:this.data.page,40:"official-account"})},hideModal:function(){this.setData({isShowModal:!1})},openContact:function(){this.hideModal(),i.report({14:"5",26:"K",27:"K017",38:this.data.page,39:"official-account",40:"open-contact"})},commonRequest:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return r.post(t,o({},e)).then((function(t){var e=t.errCode,a=t.errMsg,o=t.resData;return 0!==e?Promise.reject(new Error("服务返回错误：".concat(a))):Promise.resolve(o.followStatus)})).catch((function(t){return Promise.reject(new Error("请求出错，".concat(t.message)))}))},checkFollowStatus:function(){var t=this;return a(e.default.mark((function a(){var o,n,r,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,o="mycar"===c,e.next=4,t.commonRequest("user/official/followstatus");case 4:if(n=e.sent,!o){e.next=10;break}t.setData({followStatus:n,init:!1}),!1===n&&i.report({14:"5",26:"K",27:"K016",39:t.data.page,40:"official-account"}),e.next=16;break;case 10:return e.next=12,t.commonRequest("user/official/followstatus",{oaName:"sinan"});case 12:r=e.sent,u=!1===n&&!1===r,t.setData({followStatus:!u,init:!1}),u&&i.report({14:"5",26:"K",27:"K016",39:t.data.page,40:"official-account"});case 16:e.next=21;break;case 18:e.prev=18,e.t0=e.catch(0),s.error({errMsg:e.t0.message,logName:"关注公众号-获取关注状态数据出错"});case 21:case"end":return e.stop()}}),a,null,[[0,18]])})))()}},tmsAutoReport:!0,tmsReportEvents:[{name:"showModal",type:"bind:tap"},{name:"openContact",type:"bind:tap"},{name:"hideModal",type:"bind:tap"}],tmsComponentName:"official-account"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/movecar/components/official-account/official-account.js'});require("modules/me/pages/orderdetail/movecar/components/official-account/official-account.js");