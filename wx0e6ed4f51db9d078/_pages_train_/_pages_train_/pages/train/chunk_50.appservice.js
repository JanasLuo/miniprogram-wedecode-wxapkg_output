$gwx45_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_46 || [];
function gz$gwx45_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'showType']],[1,'success']])
Z([3,'pop-mid pop-model'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'channel']],[1,'h5']],[[2,'=='],[[7],[3,'from']],[1,'mp']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'channel']],[1,'h5']],[[2,'=='],[[7],[3,'from']],[1,'app']]])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_46=true;
var x=['./pages/train/subscribe/subscribe.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_46_1()
var oHH=_v()
_(r,oHH)
if(_oz(z,0,e,s,gg)){oHH.wxVkey=1
var cIH=_n('view')
_rz(z,cIH,'class',1,e,s,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,2,e,s,gg)){oJH.wxVkey=1
}
var lKH=_v()
_(cIH,lKH)
if(_oz(z,3,e,s,gg)){lKH.wxVkey=1
}
oJH.wxXCkey=1
lKH.wxXCkey=1
_(oHH,cIH)
}
oHH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/subscribe/subscribe.wxml'] = [$gwx45_XC_46, './pages/train/subscribe/subscribe.wxml'];else __wxAppCode__['pages/train/subscribe/subscribe.wxml'] = $gwx45_XC_46( './pages/train/subscribe/subscribe.wxml' );
	;__wxRoute = "pages/train/subscribe/subscribe";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/subscribe/subscribe.js";define("pages/train/subscribe/subscribe.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../cwx/cwx"),o=e(require("../common/TPage")),a=require("../common/model"),i=e(require("../common/util")),n={checkPerformance:!0,pageId:"10650042267",data:{showType:"",launchAPPUrl:"ctrip://wireless/h5?url=L3JuX3RyYWluX21haW4vbWFpbi5qcz9DUk5Nb2R1bGVOYW1lPVRyYWluQ1JOJkNSTlR5cGU9MSZpbml0aWFsUGFnZT1TcHJpbmdGZXN0aXZhbEluZGV4&type=5"},onLoad:function(e){var o=this;console.log("TRN SUBSCRIBE",e);var a=e.params||e.data||e||{},i={};if("string"==typeof a)try{i=JSON.parse(decodeURIComponent(a))}catch(e){}else i=a;var n=i,s=n.templateIdList,r=void 0===s?[]:s,c=n.orderId,u=void 0===c?"":c,d=n.channel,l=void 0===d?"":d,p=n.bgUrl,h=void 0===p?"":p,b=n.btnUrl,m=void 0===b?"":b,w=n.jumpUrl,f=void 0===w?"":w,I=n.from,g=void 0===I?"":I,v=n.ubtKey,x=void 0===v?"activity":v,T=n.isRedirect,j=void 0!==T&&T;console.log("--------- TRN SUBSCRIBE",i),this.templateIdList=r,this.orderId=u,this.setData({isRedirect:j,channel:l,from:g,ubtKey:x,bgUrl:decodeURIComponent(h),btnUrl:decodeURIComponent(m),jumpUrl:decodeURIComponent(f)}),t.cwx.getSystemInfo({success:function(e){wx.j("bZY");var t=e.windowHeight,a=e.statusBarHeight;o.setData({systemHeight:t,statusBarHeight:a})}})},onShow:function(){},openIdPromise:function(){var e=this;return wx.j("HPZ"),i.default.getOpenId().then((function(t){wx.j("zdy"),e.openId=t,e.ubtDevTrace("c_train_openid",t)})).catch((function(e){}))},clickSubscribe:function(){var e=this;wx.j("mz8"),console.log("this.templateIdList",this.templateIdList),t.cwx.mkt.subscribeMsg(this.templateIdList,(function(o){wx.j("aLj"),console.log("subscribeMsg",o),e.ubtTrace("subscribeMsg",o),null!=o&&o.errMsg?(e.ubtDevTrace("c_train_subscribemsgerr",null==o?void 0:o.errMsg),i.default.showToast("订阅不成功，请稍后再试","none")):"h5"==e.data.channel?e.openIdPromise().then((function(){if(wx.j("rwa"),"app"==e.data.from){var o=t.cwx.util.base64Encode("".concat(e.data.jumpUrl,"&subscribeStatus=1&openId=").concat(e.openId)),a="ctrip://wireless/h5?url=".concat(o,"&type=2");e.setData({launchAPPUrl:a})}e.setData({showType:"success"})})).catch((function(e){wx.j("MJ6"),i.default.showToast("获取openid失败")})):e.openIdPromise().then(e.subScirbeInfo).then((function(){wx.j("rdI"),e.setData({showType:"success"})})).catch((function(e){wx.j("CBw"),i.default.showToast("订阅不成功，请稍后再试","none")}))}),(function(e){wx.j("pzs"),console.log(e)}))},subScirbeInfo:function(){wx.j("5Cb");var e=i.default.getDeferred(),t={TemplateIDList:this.templateIdList,OpenId:this.openId,OrderNumber:this.orderId};return(0,a.SubscribeMessageTemplateModel)(t,(function(t){wx.j("a8Q"),1==t.RetCode?e.resolve():e.reject()})),e.promise},backToPreviousApp:function(){},backToPreviousInMp:function(){wx.j("FRf");var e="".concat(this.data.jumpUrl,"&subscribeStatus=1&openId=").concat(this.openId);this.hidePop(),this.data.isRedirect?t.cwx.redirectTo({url:"/pages/trainActivity/twebview/index?url=".concat(encodeURIComponent(e))}):this.navigateTo({url:"/pages/train/authorise/web/web",data:{url:e}})},hidePop:function(){wx.j("SkG"),this.setData({showType:""})},goBack:function(){if(wx.j("4P9"),1===getCurrentPages().length){var e="".concat(this.data.jumpUrl,"&subscribeStatus=1&openId=").concat(this.openId);t.cwx.redirectTo({url:"/pages/train/authorise/web/web",data:{url:e}})}else t.cwx.navigateBack()}};(0,o.default)(n);
},{isPage:true,isComponent:true,currentFile:'pages/train/subscribe/subscribe.js'});require("pages/train/subscribe/subscribe.js");