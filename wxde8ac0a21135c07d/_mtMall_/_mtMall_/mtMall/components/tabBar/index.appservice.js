$gwx96_XC_78=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_78 || [];
function gz$gwx96_XC_78_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_78_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_78_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_78_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'tabBarItem'])
Z([[7],[3,'tabBars']])
Z(z[0])
Z([3,'handleTabTap'])
Z([a,[3,'tab-bar-item '],[[2,'||'],[[6],[[7],[3,'tabBarItem']],[3,'className']],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'tabBarItem']],[3,'name']])
Z([[6],[[7],[3,'tabBarItem']],[3,'pagePath']])
Z([a,[3,'width: '],[[2,'/'],[1,750],[[6],[[7],[3,'tabBars']],[3,'length']]],[3,'rpx;']])
Z([3,'tab-bar-image-wrap'])
Z([[2,'==='],[[7],[3,'active']],[[7],[3,'index']]])
Z([a,[3,'tab-bar-image '],[[2,'?:'],[[6],[[7],[3,'tabBarItem']],[3,'hideActiveName']],[1,'larger'],[1,'']]])
Z([[6],[[7],[3,'tabBarItem']],[3,'iconActive']])
Z([3,'tab-bar-image'])
Z([[6],[[7],[3,'tabBarItem']],[3,'icon']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'active']],[[7],[3,'index']]],[[2,'!'],[[6],[[7],[3,'tabBarItem']],[3,'hideName']]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'active']],[[7],[3,'index']]],[[2,'!'],[[6],[[7],[3,'tabBarItem']],[3,'hideActiveName']]]])
Z([[2,'&&'],[[6],[[7],[3,'tabBarItem']],[3,'hasUnReadTips']],[[2,'>'],[[7],[3,'unReadTotalNumber']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'tabBarItem']],[3,'isShopCart']],[[2,'>'],[[7],[3,'showCount']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_78_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_78_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_78=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_78=true;
var x=['./mtMall/components/tabBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_78_1()
var o88=_v()
_(r,o88)
var f98=function(hA9,c08,oB9,gg){
var oD9=_mz(z,'view',['bindtap',4,'class',1,'data-index',2,'data-name',3,'data-page-path',4,'style',5],[],hA9,c08,gg)
var bI9=_n('view')
_rz(z,bI9,'class',10,hA9,c08,gg)
var oJ9=_v()
_(bI9,oJ9)
if(_oz(z,11,hA9,c08,gg)){oJ9.wxVkey=1
var xK9=_mz(z,'image',['class',12,'src',1],[],hA9,c08,gg)
_(oJ9,xK9)
}
else{oJ9.wxVkey=2
var oL9=_mz(z,'image',['class',14,'src',1],[],hA9,c08,gg)
_(oJ9,oL9)
}
oJ9.wxXCkey=1
oJ9.wxXCkey=3
oJ9.wxXCkey=3
_(oD9,bI9)
var lE9=_v()
_(oD9,lE9)
if(_oz(z,16,hA9,c08,gg)){lE9.wxVkey=1
}
var aF9=_v()
_(oD9,aF9)
if(_oz(z,17,hA9,c08,gg)){aF9.wxVkey=1
}
var tG9=_v()
_(oD9,tG9)
if(_oz(z,18,hA9,c08,gg)){tG9.wxVkey=1
}
var eH9=_v()
_(oD9,eH9)
if(_oz(z,19,hA9,c08,gg)){eH9.wxVkey=1
}
lE9.wxXCkey=1
aF9.wxXCkey=1
tG9.wxXCkey=1
eH9.wxXCkey=1
_(oB9,oD9)
return oB9
}
o88.wxXCkey=4
_2z(z,2,f98,e,s,gg,o88,'tabBarItem','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_78";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_78();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/tabBar/index.wxml'] = [$gwx96_XC_78, './mtMall/components/tabBar/index.wxml'];else __wxAppCode__['mtMall/components/tabBar/index.wxml'] = $gwx96_XC_78( './mtMall/components/tabBar/index.wxml' );
	;__wxRoute = "mtMall/components/tabBar/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/tabBar/index.js";define("mtMall/components/tabBar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/objectSpread2"),r=t(require("../../utils/tabBarConfig.js")),i=require("../../utils/util.js"),s=t(require("../../utils/event.js")),o=t(require("../../utils/store.js")),u=t(require("../../utils/context.js")),h=require("../../utils/navigate.js"),l=t(require("../../utils/qs.js"));Component({properties:{active:{type:Number,value:0},count:{type:Object,default:{num:0},observer:"observerCount"}},lifetimes:{attached:function(){this.initListeners(),this.initTabBar(),this.getShoppingCartInfo()}},pageLifetimes:{show:function(){this.getShoppingCartInfo()}},attached:function(){this.initListeners(),this.initTabBar()},data:{tabBars:[],unReadTotalNumber:0,showCount:0},methods:{initListeners:function(){var t=this;this.__onConfigChange=function(){t.initConfig()},s.default.on("UPDATE_CUSTOM_TAB_BAR_CONFIG",this.__onConfigChange),this.__onUnReadNumChange=function(e){t.setData({unReadTotalNumber:t.handleTotalNumber(e)})},s.default.on("getUnReadNumber",this.__onUnReadNumChange),this.__onShoppingCartCountChange=function(e){var a=e.count;t.setData({showCount:t.handleTotalNumber(a)})},s.default.on("UPDATE_SHOPPING_CART_COUNT",this.__onShoppingCartCountChange)},initTabBar:function(){this.initConfig(),this.setUnReadTotal()},initConfig:function(){var t=r.default,e={name:"购物车",pagePath:"/mtMall/pages/wxTabShopcart/index",icon:"https://p0.meituan.net/travelcube/2abd3d084afbe9b2da1f6e3a0e3cb3af1091.png",iconActive:"https://p0.meituan.net/travelcube/3878aeed95dc968814f83aa0cf6214332914.png",className:"shop-cart-tab",isShopCart:!0};if(u.default.IS_H5)t[2]=n(n({},e),{},{pagePath:"".concat("/mtMall/swing_pages/shopcart/index","?showTabBar=1&tabIndex=2")});else if(-1===t.findIndex((function(t){return"购物车"===t.name}))){var a=u.default.isMMP?0:1,i=n(n({},e),{},{pagePath:"".concat(e.pagePath,"?showTabBar=").concat(a,"&tabIndex=3")});t.splice(t.length-1,0,i);var s=t.length-1,h=t[s],c=h.pagePath,f=l.default.parse(null==c?void 0:c.split("?")[1]);f.tabIndex=s,h.pagePath="".concat(null==c?void 0:c.split("?")[0],"?").concat(l.default.stringify(f))}var d=o.default.state.customTabBarConfig;Array.isArray(d)&&d.length>0&&(t=d),this.setData({tabBars:t.filter((function(t){return!u.default.IS_CASTER||"瞧瞧"!==t.name}))})},setUnReadTotal:function(){var t=o.default.state.totalUnReadMessageNumber;this.setData({unReadTotalNumber:this.handleTotalNumber(t)}),this.setBarStyle()},handleTabTap:function(t){var e=t.currentTarget.dataset,a=e.pagePath,n=e.index,r=e.name;if(i.lxCore.lx.moduleClick("b_shangou_ol_sp_group_k0r8eqoa_mc",{button_name:r}),this.data.active!==n)if(u.default.IS_CASTER)(0,h.toPage)("redirectTo",a);else{var s=a;u.default.isMMP&&a.indexOf("wxTabShopcart")>-1&&(s="/mtMall/swing_pages/shopcart/tabbarPage/index"),(0,h.toPage)("reLaunch",s)}},setBarStyle:function(){var t=this;return a(e().mark((function a(){var n,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,i.getClientInfo)();case 2:n=e.sent,r=n.os,t.setData({isAndroid:"ios"!==r});case 5:case"end":return e.stop()}}),a)})))()},handleTotalNumber:function(t){var e=+t||0;return e>99&&(e="99+"),e},getShoppingCartInfo:function(){var t=this;return a(e().mark((function a(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.data.tabBars.some((function(t){return t.isShopCart}))){e.next=2;break}return e.abrupt("return");case 2:n=o.default.state.totalShopCartNumber,t.setData({showCount:n});case 4:case"end":return e.stop()}}),a)})))()},observerCount:function(t){var e=t.num;if(e){var a=this.data.showCount+e;this.setData({showCount:a})}},refresh:function(){this.getShoppingCartInfo()}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/tabBar/index.js'});require("mtMall/components/tabBar/index.js");