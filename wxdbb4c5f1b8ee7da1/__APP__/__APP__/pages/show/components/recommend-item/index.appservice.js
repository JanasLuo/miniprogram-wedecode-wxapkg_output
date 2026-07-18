$gwx_XC_110=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_110 || [];
function gz$gwx_XC_110_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_110_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_110_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_110_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'content']])
Z([3,'recommend-item-wrapper'])
Z([[6],[[7],[3,'content']],[3,'isHot']])
Z(z[0])
Z([1,true])
Z([[6],[[7],[3,'content']],[3,'isGood']])
Z(z[0])
Z(z[4])
Z([[6],[[7],[3,'content']],[3,'isBrand']])
Z(z[0])
Z([[6],[[7],[3,'content']],[3,'isGroupPurchase']])
Z(z[0])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'content']],[3,'isGood']]],[[2,'!'],[[6],[[7],[3,'content']],[3,'isHot']]]],[[6],[[7],[3,'content']],[3,'performanceId']]])
Z([3,'handleJump'])
Z([3,'scroll-view-stats'])
Z([[6],[[6],[[7],[3,'content']],[3,'dataSeed']],[3,'viewBid']])
Z([[6],[[6],[[7],[3,'content']],[3,'dataSeed']],[3,'val_lab']])
Z([[7],[3,'listActivityTagUrlPlus']])
Z([3,'content-wrapper'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[7],[3,'showGeneralAgentIcon']],[[7],[3,'showExclusiveAgentIcon']]],[[2,'&&'],[[7],[3,'labelList']],[[2,'>'],[[6],[[7],[3,'labelList']],[3,'length']],[1,0]]]],[[2,'&&'],[[6],[[7],[3,'content']],[3,'relievedTagVO']],[[2,'==='],[[6],[[6],[[7],[3,'content']],[3,'relievedTagVO']],[3,'isRelieved']],[1,0]]]])
Z([3,'label-wrapper'])
Z([[7],[3,'showExclusiveAgentIcon']])
Z([[7],[3,'showGeneralAgentIcon']])
Z([[2,'&&'],[[6],[[7],[3,'content']],[3,'relievedTagVO']],[[2,'==='],[[6],[[6],[[7],[3,'content']],[3,'relievedTagVO']],[3,'isRelieved']],[1,0]]])
Z([[7],[3,'labelList']])
Z([3,'display: inline-flex'])
Z([[6],[[7],[3,'content']],[3,'star']])
Z([[6],[[7],[3,'content']],[3,'score']])
Z(z[26])
Z([[7],[3,'isGameProject']])
Z([[7],[3,'showPoolPlaytimeStr']])
Z([[2,'!'],[[7],[3,'isGameProject']]])
Z([[7],[3,'priceLabel']])
Z([[2,'==='],[[6],[[7],[3,'content']],[3,'priceRangeType']],[1,0]])
Z([[6],[[6],[[7],[3,'content']],[3,'relationGroupPurchaseVO']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_110_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_110_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_110=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_110=true;
var x=['./pages/show/components/recommend-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_110_1()
var oRLB=_v()
_(r,oRLB)
if(_oz(z,0,e,s,gg)){oRLB.wxVkey=1
var xSLB=_n('view')
_rz(z,xSLB,'class',1,e,s,gg)
var oTLB=_v()
_(xSLB,oTLB)
if(_oz(z,2,e,s,gg)){oTLB.wxVkey=1
var fULB=_mz(z,'good-read',['content',3,'isHot',1],[],e,s,gg)
_(oTLB,fULB)
}
else if(_oz(z,5,e,s,gg)){oTLB.wxVkey=2
var cVLB=_mz(z,'good-read',['content',6,'isGood',1],[],e,s,gg)
_(oTLB,cVLB)
}
else if(_oz(z,8,e,s,gg)){oTLB.wxVkey=3
var hWLB=_n('brand-wall')
_rz(z,hWLB,'item',9,e,s,gg)
_(oTLB,hWLB)
}
else if(_oz(z,10,e,s,gg)){oTLB.wxVkey=4
var oXLB=_n('group-purchase-card')
_rz(z,oXLB,'item',11,e,s,gg)
_(oTLB,oXLB)
}
else if(_oz(z,12,e,s,gg)){oTLB.wxVkey=5
var cYLB=_mz(z,'view',['bindtap',13,'class',1,'data-view_bid',2,'data-view_lab',3],[],e,s,gg)
var oZLB=_v()
_(cYLB,oZLB)
if(_oz(z,17,e,s,gg)){oZLB.wxVkey=1
}
var l1LB=_n('view')
_rz(z,l1LB,'class',18,e,s,gg)
var a2LB=_v()
_(l1LB,a2LB)
if(_oz(z,19,e,s,gg)){a2LB.wxVkey=1
var o8LB=_n('view')
_rz(z,o8LB,'class',20,e,s,gg)
var f9LB=_v()
_(o8LB,f9LB)
if(_oz(z,21,e,s,gg)){f9LB.wxVkey=1
}
var c0LB=_v()
_(o8LB,c0LB)
if(_oz(z,22,e,s,gg)){c0LB.wxVkey=1
}
var hAMB=_v()
_(o8LB,hAMB)
if(_oz(z,23,e,s,gg)){hAMB.wxVkey=1
}
var oBMB=_mz(z,'performance-label',['labelList',24,'style',1],[],e,s,gg)
_(o8LB,oBMB)
f9LB.wxXCkey=1
c0LB.wxXCkey=1
hAMB.wxXCkey=1
_(a2LB,o8LB)
}
var t3LB=_v()
_(l1LB,t3LB)
if(_oz(z,26,e,s,gg)){t3LB.wxVkey=1
var cCMB=_mz(z,'star',['score',27,'star',1],[],e,s,gg)
_(t3LB,cCMB)
}
var e4LB=_v()
_(l1LB,e4LB)
if(_oz(z,29,e,s,gg)){e4LB.wxVkey=1
var oDMB=_v()
_(e4LB,oDMB)
if(_oz(z,30,e,s,gg)){oDMB.wxVkey=1
}
oDMB.wxXCkey=1
}
var b5LB=_v()
_(l1LB,b5LB)
if(_oz(z,31,e,s,gg)){b5LB.wxVkey=1
}
var o6LB=_v()
_(l1LB,o6LB)
if(_oz(z,32,e,s,gg)){o6LB.wxVkey=1
var lEMB=_v()
_(o6LB,lEMB)
if(_oz(z,33,e,s,gg)){lEMB.wxVkey=1
}
lEMB.wxXCkey=1
}
var x7LB=_v()
_(l1LB,x7LB)
if(_oz(z,34,e,s,gg)){x7LB.wxVkey=1
}
a2LB.wxXCkey=1
a2LB.wxXCkey=3
t3LB.wxXCkey=1
t3LB.wxXCkey=3
e4LB.wxXCkey=1
b5LB.wxXCkey=1
o6LB.wxXCkey=1
x7LB.wxXCkey=1
_(cYLB,l1LB)
oZLB.wxXCkey=1
_(oTLB,cYLB)
}
else{oTLB.wxVkey=6
}
oTLB.wxXCkey=1
oTLB.wxXCkey=3
oTLB.wxXCkey=3
oTLB.wxXCkey=3
oTLB.wxXCkey=3
oTLB.wxXCkey=3
_(oRLB,xSLB)
}
oRLB.wxXCkey=1
oRLB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_110";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_110();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/recommend-item/index.wxml'] = [$gwx_XC_110, './pages/show/components/recommend-item/index.wxml'];else __wxAppCode__['pages/show/components/recommend-item/index.wxml'] = $gwx_XC_110( './pages/show/components/recommend-item/index.wxml' );
	;__wxRoute = "pages/show/components/recommend-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/recommend-item/index.js";define("pages/show/components/recommend-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../../scripts/show/activity"),i=(t=e)&&t.__esModule?t:{default:t},n=require("../../../../scripts/show/utils"),a=require("miniprogram-computed"),o=getApp();o.MovieComponent({behaviors:[a],properties:{content:{type:Object,value:null,observer:function(){this.init()}},defaultColor:{type:String,value:"#F5F5F5"}},data:{labelList:[],priceLabel:"",iosFlag:!1,bgcolorLoad:!0,formatPosterUrl:"",isGameProject:!1,isShowPoolSale:!1,showPoolPlaytimeStr:""},computed:{listActivityTagUrlPlus:function(t){return!(!t.content||!t.content.couponActivityTagVO)&&t.content.couponActivityTagVO.listActivityTagUrlPlus},showGeneralAgentIcon:function(t){if(!t.content)return!1;var e=t.content,i=e.exclusive;return!(!e.generalAgent||i)},showExclusiveAgentIcon:function(t){return t.content&&!!t.content.exclusive}},lifetimes:{ready:function(){this.init();var t=/ios/i.test(wx.getSystemInfoSync().system);this.setData({iosFlag:t})},detached:function(){}},methods:{init:function(){var t=o.img(this.data.content.posterUrl,{w:338,h:450}),e=(this.data.content,this.data.content||{}),i=e.categoryId,n=e.saleType,a=e.playTime,r=e.playerMinNumLimit,l=e.playerMaxNumLimit,s=14===i,c=1===n,u="";c&&(u+=r+"-"+l+"人 | "),a&&(u+=a+"分钟"),this.setData({labelList:this.labelList(),priceLabel:this.priceLabel(),formatPosterUrl:t,isGameProject:s,isShowPoolSale:c,showPoolPlaytimeStr:u})},handleJump:function(){var t=this.data.content||{},e=t.performanceId,a=t.jumpUrl,o=t.dataSeed,r=t.jumpDetailUrl,l=void 0===r?"":r;a||(a="/pages/show/detail/index?id="+e),l&&(a=(0,n.transformShowDetailUrl)(l)),a&&(o&&this.stats(o.bid,o.val_lab),i.default.jumpPageOrWeb(a))},labelList:function(){var t=this.data.content;if(!t)return null;var e=t.seatType,i=t.discountTag,n=t.hasPromotion,a=[],o=2;return this.data.showExclusiveAgentIcon&&o--,this.data.showGeneralAgentIcon&&o--,(i||n)&&a.push({icon:null,label:"有优惠"}),1===e&&a.push({icon:"https://obj.pipi.cn/festatic/common/image/4cf16c52f80dc40f4b2485fa95f42b76.png",label:"选座购票"}),a.slice(0,o)},priceLabel:function(){var t=this.data.content;if(!t)return"";var e=t.priceRange,i=t.lowestPrice,n=(t.performanceId,t.minSellPrice);return null!=n?"¥ "+n:"价格待定"===e?"价格待定":null==i?"":"¥ "+i},loadImage:function(){this.setData({bgcolorLoad:!1})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/recommend-item/index.js'});require("pages/show/components/recommend-item/index.js");