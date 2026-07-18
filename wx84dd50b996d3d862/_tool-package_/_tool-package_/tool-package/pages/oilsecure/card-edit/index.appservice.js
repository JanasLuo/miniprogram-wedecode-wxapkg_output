$gwx10_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_79 || [];
function gz$gwx10_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'navTitle']])
Z([[7],[3,'confirmLayerShow']])
Z([[7],[3,'deleteLayerShow']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_79=true;
var x=['./tool-package/pages/oilsecure/card-edit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_79_1()
var xWW=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,xWW)
var bUW=_v()
_(r,bUW)
if(_oz(z,3,e,s,gg)){bUW.wxVkey=1
}
var oVW=_v()
_(r,oVW)
if(_oz(z,4,e,s,gg)){oVW.wxVkey=1
}
var oXW=_n('app-privacy-setting')
_rz(z,oXW,'id',5,e,s,gg)
_(r,oXW)
bUW.wxXCkey=1
oVW.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/oilsecure/card-edit/index.wxml'] = [$gwx10_XC_79, './tool-package/pages/oilsecure/card-edit/index.wxml'];else __wxAppCode__['tool-package/pages/oilsecure/card-edit/index.wxml'] = $gwx10_XC_79( './tool-package/pages/oilsecure/card-edit/index.wxml' );
	;__wxRoute = "tool-package/pages/oilsecure/card-edit/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/oilsecure/card-edit/index.js";define("tool-package/pages/oilsecure/card-edit/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../../utils/debounce.js")),a=s(require("../../../../requests/request")),i=s(require("../../../../utils/util.js")),o=require("../../../utils/helper.js");function s(e){return e&&e.__esModule?e:{default:e}}var u;Page({data:{oilCode:"",navTitle:"",submitOilCode:"",submitPhone:"",confirmLayerShow:!1,deleteLayerShow:!1},onLoad:(u=n(t().mark((function e(n){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getUserInfo();case 2:this.setPageType(n),n.oilCode&&this.getOilCardInfo(n);case 4:case"end":return e.stop()}}),e,this)}))),function(e){return u.apply(this,arguments)}),onShow:function(){},cinSubmitInfo:function(t){var n=t.detail.value,r=t.currentTarget.dataset.type;this.setData(e({},r,n))},noTap:function(){},setPageType:function(e){e.oilCode=e.oilCode||"",this.setData({oilCode:e.oilCode,navTitle:e.oilCode?"编辑油卡":"添加油卡"})},getUserInfo:function(){var e=this;return n(t().mark((function n(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,o.getUserInfo)();case 2:(r=t.sent).userid&&(i.default.bindUserInfo(),e.setData({myInfo:r}));case 4:case"end":return t.stop()}}),n)})))()},toPolicy:(0,r.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat("https://mobile.app.autohome.com.cn/set_v7.5.0/html/protocols.json")})}),300),showConfirmLayer:(0,r.default)((function(){this.setData({confirmLayerShow:!0})}),300),hideConfirmLayer:(0,r.default)((function(){this.setData({confirmLayerShow:!1})}),300),showDeleteLayer:(0,r.default)((function(){this.setData({deleteLayerShow:!0})}),300),hideDeleteLayer:(0,r.default)((function(){this.setData({deleteLayerShow:!1})}),300),deleteCard:(0,r.default)((function(){this.addOrDeleteOilcardInfo("delete"),this.hideDeleteLayer()}),300),setCardInfo:(0,r.default)((function(){this.hideConfirmLayer(),this.addOrDeleteOilcardInfo("add")}),300),getOilCardInfo:function(e){var r=this;return n(t().mark((function n(){var a,i,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:console.log("回显油卡信息"),a=e.id,i=e.oilNum,o=e.mobile,r.setData({id:a,submitOilCode:i,submitPhone:o});case 3:case"end":return t.stop()}}),n)})))()},addOrDeleteOilcardInfo:function(e){var r=this;return n(t().mark((function n(){var i,o,s,u,c,d,l,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,i=r.data,o=i.submitOilCode,s=i.submitPhone,u=i.myInfo,c=u.userid,d=u.nickname,l={oilNum:o,userId:c,platform:"706"},"add"!==e){t.next=11;break}return l.mobile=s,l.userName=d,t.next=8,a.default.addOilcard({data:l});case 8:f=t.sent,t.next=15;break;case 11:return l.id=r.data.id,t.next=14,a.default.deleteOilcard({data:l});case 14:f=t.sent;case 15:return console.log(f,"油卡信息"),t.next=18,wx.showToast({icon:"none",title:f.message});case 18:2e4===f.status&&setTimeout((function(){wx.navigateBack()}),1e3),t.next=25;break;case 21:throw t.prev=21,t.t0=t.catch(0),wx.showToast({icon:"none",title:res.message}),t.t0;case 25:case"end":return t.stop()}}),n,null,[[0,21]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/oilsecure/card-edit/index.js'});require("tool-package/pages/oilsecure/card-edit/index.js");