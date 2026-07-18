$gwx11_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_11 || [];
function gz$gwx11_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'promoNum']],[[2,'-'],[1,1]]])
Z([3,'callAppError'])
Z([3,'callAppSuccess'])
Z([3,'openContact'])
Z([3,'立即打开'])
Z([1,false])
Z([[7],[3,'openUrl']])
Z([3,'aplay_bmtxcx_cbar_d1'])
Z([3,'daozong_xiuyu_wwj_deal'])
Z([3,'deal'])
Z([[7],[3,'isShowContact']])
Z([[7],[3,'dealid']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_11=true;
var x=['./gnc/components/deal-open-app/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_11_1()
var xAC=_v()
_(r,xAC)
if(_oz(z,0,e,s,gg)){xAC.wxVkey=1
var oBC=_mz(z,'call-app',['bind:callAppError',1,'bind:callAppSuccess',1,'bind:openContact',2,'btnName',3,'fromAppShare',4,'launchAppUrl',5,'lch',6,'pgName',7,'pushType',8,'showContactModal',9,'typeId',10],[],e,s,gg)
_(xAC,oBC)
}
xAC.wxXCkey=1
xAC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gnc/components/deal-open-app/index.wxml'] = [$gwx11_XC_11, './gnc/components/deal-open-app/index.wxml'];else __wxAppCode__['gnc/components/deal-open-app/index.wxml'] = $gwx11_XC_11( './gnc/components/deal-open-app/index.wxml' );
	;__wxRoute = "gnc/components/deal-open-app/index";__wxRouteBegin = true;__wxAppCurrentFile__="gnc/components/deal-open-app/index.js";define("gnc/components/deal-open-app/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0}),i=require("../../../npm/@analytics/wechat-sdk/lib/index.js");Component({properties:{poi:{type:null,observer:"init"},dealid:{type:String}},data:{promoNum:-1,isShowContact:!1,openUrl:""},methods:{callAppSuccess:function(){},openContact:function(){var t={type:0===this.data.promoNum?1:0};i.moduleClick("b_group_dxlqevn2_mc",t)},callAppError:function(){this.setData({isShowContact:!0})},init:function(e){if(e){var a=getApp(),o=this;a.login().then((function(){var n=a.globalData,c=n.cityId,d=n.userId;new Promise((function(a,n){var p={poiid:e,shopid:e,cityid:c,userId:d,platform:2};t.request({url:"https://i.meituan.com/api/vc/deal/client/doll/machine/deal/promo/load",data:p,success:function(t){if(console.log("========>",t),o.setData({promoNum:t.data.msg,openUrl:"imeituan://www.meituan.com/detail?did=".concat(o.data.dealid)}),-1!==t.data.msg){var e={type:0===t.data.msg?1:0};i.moduleView("b_group_dxlqevn2_mv",e)}},fail:function(t){n(t)}})})).then((function(t){})).catch((function(t){}))}))}}}});
},{isPage:false,isComponent:true,currentFile:'gnc/components/deal-open-app/index.js'});require("gnc/components/deal-open-app/index.js");