$gwx13_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_12 || [];
function gz$gwx13_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([[7],[3,'navbarData']])
Z([3,'coupon-list-content'])
Z([3,'true'])
Z([3,'index'])
Z([[7],[3,'couponList']])
Z([[7],[3,'index']])
Z([3,'coupon-item'])
Z([3,'onSelectCoupon'])
Z([a,[3,'coupon-item-top '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'canCheck']],[1,''],[1,'disabled']]])
Z([[6],[[7],[3,'item']],[1,'couponCode']])
Z(z[6])
Z([[6],[[7],[3,'item']],[3,'deductionAmount']])
Z([3,'openRemark'])
Z([3,'coupon-item-bottom'])
Z(z[6])
Z([[6],[[7],[3,'item']],[3,'canCheck']])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'remark']],[3,'length']],[1,30]],[[2,'!'],[[6],[[7],[3,'item']],[3,'showRemark']]]])
Z([[6],[[7],[3,'item']],[3,'showRemark']])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'unUsedMessage']],[3,'length']],[1,18]],[[2,'!'],[[6],[[7],[3,'item']],[3,'showMessage']]]])
Z([[6],[[7],[3,'item']],[3,'showMessage']])
Z([[7],[3,'isIPhoneX']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_12=true;
var x=['./pages/bus/coupon/coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_12_1()
var tYJ=_mz(z,'nav-bar',['bindback',0,'navbarData',1],[],e,s,gg)
_(r,tYJ)
var eZJ=_mz(z,'scroll-view',['class',2,'scrollY',1],[],e,s,gg)
var o2J=_v()
_(eZJ,o2J)
var x3J=function(f5J,o4J,c6J,gg){
var o8J=_n('view')
_rz(z,o8J,'class',7,f5J,o4J,gg)
var c9J=_mz(z,'view',['bindtap',8,'class',1,'data-id',2,'data-index',3],[],f5J,o4J,gg)
var o0J=_v()
_(c9J,o0J)
if(_oz(z,12,f5J,o4J,gg)){o0J.wxVkey=1
}
o0J.wxXCkey=1
_(o8J,c9J)
var lAK=_mz(z,'view',['bindtap',13,'class',1,'data-index',2],[],f5J,o4J,gg)
var aBK=_v()
_(lAK,aBK)
if(_oz(z,16,f5J,o4J,gg)){aBK.wxVkey=1
var tCK=_v()
_(aBK,tCK)
if(_oz(z,17,f5J,o4J,gg)){tCK.wxVkey=1
}
var eDK=_v()
_(aBK,eDK)
if(_oz(z,18,f5J,o4J,gg)){eDK.wxVkey=1
}
tCK.wxXCkey=1
eDK.wxXCkey=1
}
else{aBK.wxVkey=2
var bEK=_v()
_(aBK,bEK)
if(_oz(z,19,f5J,o4J,gg)){bEK.wxVkey=1
}
var oFK=_v()
_(aBK,oFK)
if(_oz(z,20,f5J,o4J,gg)){oFK.wxVkey=1
}
bEK.wxXCkey=1
oFK.wxXCkey=1
}
aBK.wxXCkey=1
_(o8J,lAK)
_(c6J,o8J)
return c6J
}
o2J.wxXCkey=2
_2z(z,5,x3J,e,s,gg,o2J,'item','index','{{index}}')
var b1J=_v()
_(eZJ,b1J)
if(_oz(z,21,e,s,gg)){b1J.wxVkey=1
}
b1J.wxXCkey=1
_(r,eZJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/coupon/coupon.wxml'] = [$gwx13_XC_12, './pages/bus/coupon/coupon.wxml'];else __wxAppCode__['pages/bus/coupon/coupon.wxml'] = $gwx13_XC_12( './pages/bus/coupon/coupon.wxml' );
	;__wxRoute = "pages/bus/coupon/coupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/coupon/coupon.js";define("pages/bus/coupon/coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../index.js");(0,e.CPage)({customStyle:"custom",data:{navbarData:{customHome:!1,customBack:!0,showCapsule:!1,showBack:!1,showColor:!1,navigationBarColor:"#ffffff"},couponList:[],unUseChecked:!1},onLoad:function(a){var o=this,t=e.BusShared.get(a.couponList),s=e.BusShared.get(a.usedCoupon);if(t&&t.length>0){var n=[];t.forEach((function(e){wx.j("0jQ");var a=new Date(e.couponEndDate.replace(/\-/g,"/"));e.couponEndDate=a.format("yyyy-MM-dd hh:mm"),e.canCheck=!e._unavailable&&(e._aviable&&e._canuse),e.unUsedMessage=e._unavailable?e.unavailableReason:e.alartMessage.join(";"),e.checked=!1,s&&s.couponCode===e.couponCode&&(e.checked=!0,n.push(e))})),this.setData({usedCoupon:n,couponList:t},(function(){wx.j("uVN"),e.BusShared.save("usedCoupon",o.data.usedCoupon)}))}s||this.onUnUseCoupon()},onBack:function(){wx.j("Yz7"),this.navigateBack(),e.BusShared.save("usedCoupon",this.data.usedCoupon)},openRemark:function(e){wx.j("52b");var a=this.data.couponList,o=e.currentTarget.dataset.index,t=a[o];t.canCheck?t.remark.length>30&&(a[o].showRemark=!a[o].showRemark,this.setData({couponList:a})):t.unUsedMessage.length>18&&(a[o].showMessage=!a[o].showMessage,this.setData({couponList:a}))},deleteCoupon:function(){wx.j("w1y");var e=this.data.couponList;e.forEach((function(e){wx.j("gHW"),e.checked=!1})),this.setData({couponList:e})},onUnUseCoupon:function(){var a=this;wx.j("xIy"),this.data.unUseChecked||(this.deleteCoupon(),this.setData({usedCoupon:[]},(function(){wx.j("c7M"),e.BusShared.save("usedCoupon",a.data.usedCoupon)}))),this.setData({unUseChecked:!this.data.unUseChecked})},onSelectCoupon:function(a){var o=this;wx.j("EDt");var t=this.data.couponList,s=a.currentTarget.dataset.index,n=t[s];if(n.canCheck&&!n.checked){this.deleteCoupon(),this.setData({unUseChecked:!1}),t[s].checked=!t[s].checked;var u=[],c=a.currentTarget.dataset.id||"";(this.data.couponList||[]).forEach((function(e){wx.j("bRA"),c===e.couponCode&&u.push(e)})),this.setData({usedCoupon:u,couponList:t},(function(){wx.j("mw5"),e.BusShared.save("usedCoupon",o.data.usedCoupon)}))}}});
},{isPage:true,isComponent:true,currentFile:'pages/bus/coupon/coupon.js'});require("pages/bus/coupon/coupon.js");