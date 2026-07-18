$gwx51_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_2 || [];
function gz$gwx51_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_2=true;
var x=['./pages/carNew/isd/subPages/orderDetail/index.wxml','../../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_2_1()
var eN=e_[x[0]].i
_ai(eN,x[1],e_,x[0],1,1)
var bO=_v()
_(r,bO)
var oP=_oz(z,1,e,s,gg)
var xQ=_gd(x[0],oP,e_,d_)
if(xQ){
var oR=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[0],2,14)
eN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/carNew/isd/subPages/orderDetail/index.wxml'] = [$gwx51_XC_2, './pages/carNew/isd/subPages/orderDetail/index.wxml'];else __wxAppCode__['pages/carNew/isd/subPages/orderDetail/index.wxml'] = $gwx51_XC_2( './pages/carNew/isd/subPages/orderDetail/index.wxml' );
	;__wxRoute = "pages/carNew/isd/subPages/orderDetail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/carNew/isd/subPages/orderDetail/index.js";define("pages/carNew/isd/subPages/orderDetail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[8080],{89324:function(e,t,n){var o=n(32180),r=n(298),i=n(19153),a=n(57042),c=n(24460),u=n(20597),s=n(91865),f=n(21867),l=n(45023),d=(n(90201),n(71515)),p=n(92954),x=n(39741),g=n(74263),w=n(33675),h=n.n(w),m=n(2269),v=function(e){function t(e){var n;return(0,a.Z)(this,t),n=(0,u.Z)(this,t,[e]),(0,l.Z)(n,"orderId",""),(0,l.Z)(n,"options",void 0),(0,l.Z)(n,"isPIPGPage",!1),(0,l.Z)(n,"setOrderId",(function(){var e;wx.j("j0T");var t=null===(e=(0,p.getCurrentInstance)())||void 0===e||null===(e=e.router)||void 0===e?void 0:e.params;n.orderId=(null==t?void 0:t.orderId)||""})),(0,l.Z)(n,"getOrderData",(function(e){wx.j("4vO"),g.User.checkToLogin().then((function(){wx.j("KZZ");var e="".concat(g.Utils.getXTaroH5DomainURL(),"/orderDetail?orderId=").concat(n.orderId,"&apptype=OSD_C_WX"),t=n;h().syncLogin.load({url:e,isLogin:{IsAuthentication:!0,showDirectLoginBtn:!0},needWriteCrossTicket:!0,success:function(e){wx.j("tTO"),t.setState({OSDJumpUrl:e})},fail:function(e){wx.j("QxO"),g.ToastLoading.showToast({title:"系统繁忙",complete:h().navigateBack})}})})).catch((function(){wx.j("uEr"),g.ToastLoading.showToast({title:"系统繁忙",complete:h().navigateBack})}))})),n.state={OSDJumpUrl:""},n.setOrderId(),n.checkPerformance=!0,n}return(0,f.Z)(t,e),(0,c.Z)(t,[{key:"getPageId",value:function(){return wx.j("833"),this.pageId=g.Channel.getPageId().ORDER_DETAIL.ID,this.pageId}},{key:"onReady",value:function(){(0,s.Z)(t,"onReady",this,3)([])}},{key:"onLoad",value:function(e){this.options=e,(0,s.Z)(t,"onLoad",this,3)([e]),this.getOrderData(!0)}},{key:"componentWillUnmount",value:function(){wx.j("Qrh"),(0,s.Z)(t,"componentWillUnmount",this,3)([])}},{key:"onPageReady",value:function(){wx.j("28f"),this.performanceMonitor.interactiveStart=new Date,this.performanceMonitor.submit(),this.performanceMonitor.contentShowStart=this.performanceMonitor.interactiveStart,this.performanceMonitor.submitTTI()}},{key:"render",value:function(){wx.j("Zuf");var e=this.state.OSDJumpUrl;return(0,m.jsx)(m.Fragment,{children:(0,m.jsx)(d.WebView,{src:e})})}}])}(x.Z),I=n(34848),T=(0,i.connect)((function(e){return{}}),(function(e){return{}}))(v),Z=(0,I.Z)(T),j=function(e){return(0,m.jsx)(Z,(0,r.Z)({},e))};Page((0,o.createPageConfig)(j,"pages/carNew/isd/subPages/orderDetail/index",{root:{cn:[]}},{navigationBarTitleText:"订单详情",navigationBarTextStyle:"black",navigationBarBackgroundColor:"#ffffff",usingComponents:{"perinfo-protect-float":"@miniapp/cwx/component/perInfoProtectFloat/index"},disableScroll:!0}||{}))},95043:function(e){e.exports=require("../../../../../3rd/coffeebean.record.min.js")},79181:function(e){e.exports=require("../../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../../../cwx/cwx")},65238:function(e){e.exports=require("../../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../../cwx/ext/performance/checkTTI")},33675:function(e){e.exports=require("../../../../../cwx/cwx")},44353:function(e){e.exports=require("../../../../../cwx/cwx.js")},46346:function(e){e.exports=require("../../../../../cwx/ext/global")},2420:function(e){e.exports=require("../../../../../cwx/ext/perInfoProtect/checkRediToGuide")}},function(e){e.O(0,[7606,2107,1216,8592],(function(){return t=89324,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/carNew/isd/subPages/orderDetail/index.js'});require("pages/carNew/isd/subPages/orderDetail/index.js");