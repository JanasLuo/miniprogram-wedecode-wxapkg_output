$gwx51_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_15 || [];
function gz$gwx51_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_15=true;
var x=['./pages/carNew/isd/subPages/coupon/index.wxml','../../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_15_1()
var oTC=e_[x[0]].i
_ai(oTC,x[1],e_,x[0],1,1)
var cUC=_v()
_(r,cUC)
var oVC=_oz(z,1,e,s,gg)
var lWC=_gd(x[0],oVC,e_,d_)
if(lWC){
var aXC=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cUC.wxXCkey=3
lWC(aXC,aXC,cUC,gg)
gg.f=cur_globalf
}
else _w(oVC,x[0],2,14)
oTC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/carNew/isd/subPages/coupon/index.wxml'] = [$gwx51_XC_15, './pages/carNew/isd/subPages/coupon/index.wxml'];else __wxAppCode__['pages/carNew/isd/subPages/coupon/index.wxml'] = $gwx51_XC_15( './pages/carNew/isd/subPages/coupon/index.wxml' );
	;__wxRoute = "pages/carNew/isd/subPages/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/carNew/isd/subPages/coupon/index.js";define("pages/carNew/isd/subPages/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[342],{50022:function(e,n,o){var s=o(32180),c=o(298),i=o(19153),t=o(57042),a=o(24460),l=o(20597),u=o(91865),r=o(21867),p=o(45023),d=o(90201),x=o(71515),h=o(33675),m=o(39741),j=o(90129),w=o(95440),f=o(2269),v=function(e){wx.j("eLP");var n=e.disabled,o=e.coupon,s=e.selectedCoupon,c=e.onTapCheckCoupon,t=(0,d.useState)(!1),a=(0,j.Z)(t,2),l=a[0],u=a[1],r=(0,d.useCallback)((function(e){wx.j("toW"),e.stopPropagation(),u(!l)}),[l]);return(0,f.jsxs)(x.View,{className:(0,i.classnames)("coupon-box",l||n?"coupon-active":"",n?"coupon-disabled":""),onClick:function(){wx.j("7E4"),c(o)},"data-testid":w.UITestID.car_testid_page_coupon_box,children:[(0,f.jsxs)(x.View,{className:"coupon-box-inner",children:[(0,f.jsxs)(x.View,{className:"coupon-side",children:[(0,f.jsxs)(x.Text,{className:"coupon-price",children:[(null==o?void 0:o.deductionPercent)||(null==o?void 0:o.deductionAmount),(0,f.jsx)(x.Text,{className:"coupon-price-unit",children:null==o?void 0:o.unitName})]}),(0,f.jsx)(x.Text,{className:"coupon-price-text",children:1===(null==o?void 0:o.payofftype)?"返现":"立减"})]}),(0,f.jsxs)(x.View,{className:"coupon-main",children:[(0,f.jsxs)(x.View,{className:"coupon-info",children:[(0,f.jsx)(x.Text,{className:"coupon-name line2",children:null==o?void 0:o.couponName}),(null==o?void 0:o.description)&&(0,f.jsx)(x.Text,{className:"coupon-text line2",children:null==o?void 0:o.description}),(0,f.jsxs)(x.Text,{className:"coupon-date",children:["有效期至",null==o?void 0:o.expiredDate]})]}),(0,f.jsxs)(x.View,{className:"coupon-detail-link",onClick:r,"data-testid":w.UITestID.car_testid_page_coupon_detail,children:[(0,f.jsx)(x.Text,{className:"coupon-link-text",children:"使用说明"}),(0,f.jsx)(x.Text,{className:(0,i.classnames)("icon-drop-down",l?"active":"")})]})]}),!n&&(0,f.jsx)(x.View,{className:"coupon-check",children:(0,f.jsx)(x.View,{className:(0,i.classnames)(s&&(null==s?void 0:s.code)===(null==o?void 0:o.code)?"icon-selected":"icon-un-selected")})})]}),l&&(0,f.jsxs)(x.View,{className:"coupon-rules",children:[(0,f.jsxs)(x.View,{className:"rules-item",children:[(0,f.jsx)(x.Text,{className:"rules-title",children:"优惠券规则: "}),(0,f.jsx)(x.Text,{className:"rules-text",children:null==o?void 0:o.couponDesc})]}),(0,f.jsxs)(x.View,{className:"rules-item",children:[(0,f.jsx)(x.Text,{className:"rules-title",children:"有效期至: "}),(0,f.jsx)(x.Text,{className:"rules-text",children:null==o?void 0:o.expiredDate})]})]}),n&&(0,f.jsx)(x.View,{className:"coupon-disabled-text",children:(0,f.jsx)(x.Text,{children:null==o?void 0:o.extDesc})})]})},N=function(e){var n=e.text;return(0,f.jsxs)(x.View,{className:"empty-box",children:[(0,f.jsx)(x.View,{className:"empty-lottie"}),(0,f.jsx)(x.View,{className:"empty-text",children:n})]})},C=function(){return(0,f.jsx)(x.View,{className:"coupon-footer",children:"到底啦~"})},g=o(74263),b=o(84478),T=function(e){function n(e){var o;return(0,t.Z)(this,n),o=(0,l.Z)(this,n,[e]),(0,p.Z)(o,"options",void 0),(0,p.Z)(o,"isLoginPending",!1),(0,p.Z)(o,"onChangeTab",(function(e){wx.j("gxI"),o.setState({activeTab:e.target.dataset.value})})),(0,p.Z)(o,"onTapCheckCoupon",(function(e){wx.j("k5T"),o.props.selectDontUseCoupon(!1),o.props.changeCoupon(e),h.cwx.navigateBack()})),(0,p.Z)(o,"onTapNoCheckCoupon",(function(){wx.j("k2V"),o.props.selectDontUseCoupon(!0),o.props.changeCoupon(),h.cwx.navigateBack()})),o.state={activeTab:0,selectedDontUse:!1},o.checkPerformance=!0,o}return(0,r.Z)(n,e),(0,a.Z)(n,[{key:"getPageId",value:function(){return wx.j("XkR"),this.pageId=g.Channel.getPageId().COUPON.ID,this.pageId}},{key:"componentWillUnmount",value:function(){var e=this;wx.j("qFl"),(0,u.Z)(n,"componentWillUnmount",this,3)([]),b.po.afterNavigateBack((function(n){wx.j("3It"),e.props.backToBooking(n)}))}},{key:"componentDidHide",value:function(){(0,u.Z)(n,"componentDidHide",this,3)([])}},{key:"render",value:function(){var e,n,o=this;wx.j("ObQ");var s=this.props,c=s.usableCoupons,t=s.couponList,a=s.unusableCoupons,l=s.selectedCoupon;return(0,f.jsxs)(x.View,{className:"coupon-wrap",children:[(0,f.jsxs)(x.View,{className:"coupon-tabs",children:[(0,f.jsxs)(x.View,{onClick:this.onChangeTab,"data-value":0,className:(0,i.classnames)("coupon-tab",0===this.state.activeTab?"active":""),children:["可用优惠(",null==c?void 0:c.length,")"]}),(0,f.jsxs)(x.View,{onClick:this.onChangeTab,"data-value":1,className:(0,i.classnames)("coupon-tab",1===this.state.activeTab?"active":""),"data-testid":w.UITestID.car_testid_page_coupon_tab_unable,children:["不可用优惠(",null==a?void 0:a.length,")"]})]}),this.state.activeTab?(0,f.jsx)(x.View,{className:"coupon-content",children:(0,f.jsxs)(x.ScrollView,{scrollY:!0,className:"coupon-scroll",children:[!(null!=a&&a.length)&&(0,f.jsx)(N,{text:"您暂时没有不可用优惠券～"}),!(null==a||!a.length)&&(0,f.jsxs)(x.View,{className:"coupon-list",children:[null==a?void 0:a.map((function(e){return(0,f.jsx)(v,{onTapCheckCoupon:g.Utils.noop,coupon:e,disabled:!e.isEnabled})})),(0,f.jsx)(C,{})]})]})}):(0,f.jsx)(x.View,{className:"coupon-content",children:(0,f.jsxs)(x.ScrollView,{scrollY:!0,className:"coupon-scroll",children:[(null==t||null===(e=t.notices)||void 0===e?void 0:e[0])&&(0,f.jsx)(x.View,{className:"coupon-tip",children:(0,f.jsx)(x.Text,{className:"coupon-tip-text",children:null==t||null===(n=t.notices)||void 0===n?void 0:n[0]})}),!(null!=c&&c.length)&&(0,f.jsx)(N,{text:"您暂时没有可用优惠券～"}),!(null==c||!c.length)&&(0,f.jsxs)(x.View,{className:"coupon-list",children:[null==c?void 0:c.map((function(e){return(0,f.jsx)(v,{coupon:e,selectedCoupon:l,disabled:!e.isEnabled,onTapCheckCoupon:o.onTapCheckCoupon})})),(0,f.jsx)(x.View,{onClick:this.onTapNoCheckCoupon,className:"coupon-box","data-testid":w.UITestID.car_testid_page_coupon_dont_use,children:(0,f.jsxs)(x.View,{className:"coupon-box-inner",children:[(0,f.jsx)(x.View,{className:"coupon-main",children:(0,f.jsx)(x.View,{className:"coupon-name line2",children:"不使用任何优惠券"})}),(0,f.jsx)(x.View,{className:"coupon-check",children:(0,f.jsx)(x.View,{className:(0,i.classnames)(this.props.IsSelectedDontUseCoupon?"icon-selected":"icon-un-selected")})})]})}),(0,f.jsx)(C,{})]})]})}),(0,f.jsx)(x.View,{className:"view-check",onAnimationEnd:function(){return o.viewReadyHandle&&o.viewReadyHandle()}})]})}}])}(m.Z),k=o(41664),V=o(84660),D=o(11322),I=o(48169),_=o(66325),U=o(62726),B=o(34848),P=(0,i.connect)((function(e){wx.j("NOc");var n=(g.Utils.isCtripOsd()?(0,V.KP)(e):(0,k.KP)(e)).couponList;return{couponList:n,usableCoupons:(null==n?void 0:n.usableCoupons)||[],unusableCoupons:(null==n?void 0:n.unusableCoupons)||[],selectedCoupon:g.Utils.isCtripOsd()?(0,D._D)(e):(0,k._D)(e),IsSelectedDontUseCoupon:g.Utils.isCtripOsd()?(0,D.C8)(e):(0,k.C8)(e)}}),(function(e){return wx.j("jBR"),g.Utils.isCtripOsd()?{queryPriceInfo:function(){return e((0,_.B2)())},changeCoupon:function(n){wx.j("nvf"),e((0,U.ex)(n)),e((0,_.B2)())},backToBooking:function(n){wx.j("6Ls"),e((0,U.EL)(n)),e((0,_.BG)(!0))},selectDontUseCoupon:function(n){wx.j("maR"),e((0,U.zE)(n))}}:{queryPriceInfo:function(){return e((0,I.B2)())},changeCoupon:function(n){wx.j("87a"),e((0,I.ex)(n)),e((0,I.B2)())},backToBooking:function(n){wx.j("gFq"),e((0,I.EL)(n)),e((0,I.BG)(!0))},selectDontUseCoupon:function(n){wx.j("vzD"),e((0,I.zE)(n))}}}))(T),q=(0,B.Z)(P),Z=function(e){return(0,f.jsx)(q,(0,c.Z)({},e))};Page((0,s.createPageConfig)(Z,"pages/carNew/isd/subPages/coupon/index",{root:{cn:[]}},{navigationBarTitleText:"优惠券",navigationBarTextStyle:"black",navigationBarBackgroundColor:"#ffffff"}||{}))},95043:function(e){e.exports=require("../../../../../3rd/coffeebean.record.min.js")},79181:function(e){e.exports=require("../../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../../../cwx/cwx")},65238:function(e){e.exports=require("../../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../../cwx/ext/performance/checkTTI")},33675:function(e){e.exports=require("../../../../../cwx/cwx")},44353:function(e){e.exports=require("../../../../../cwx/cwx.js")},46346:function(e){e.exports=require("../../../../../cwx/ext/global")},2420:function(e){e.exports=require("../../../../../cwx/ext/perInfoProtect/checkRediToGuide")}},function(e){e.O(0,[7606,2107,1216,8592],(function(){return n=50022,e(e.s=n);var n})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/carNew/isd/subPages/coupon/index.js'});require("pages/carNew/isd/subPages/coupon/index.js");