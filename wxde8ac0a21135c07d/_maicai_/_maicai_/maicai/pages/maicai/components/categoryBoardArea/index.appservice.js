$gwx61_XC_111=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_111 || [];
function gz$gwx61_XC_111_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_111_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_111_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_111_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'boardData']])
Z([3,'onMvReport'])
Z([1,'b_chaoshi_qs74e1gs_mv'])
Z([3,'onTapCategory'])
Z([3,'board-area'])
Z([3,'handleListScroll'])
Z([3,'category-scroll-c'])
Z([3,'true'])
Z([3,'item'])
Z([[6],[[7],[3,'boardData']],[3,'boardItems']])
Z([3,'index'])
Z([3,'onTapSku'])
Z([3,'category-sku'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'onSkuMvReport'])
Z([1,'b_chaoshi_cbduxku3_mv'])
Z([[9],[[8],'index',[[7],[3,'index']]],[[10],[[7],[3,'item']]]])
Z([3,'bitc-image'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'boardPic']])
Z([[9],[[9],[[8],'width',[1,'160rpx']],[[8],'height',[1,'160rpx']]],[[8],'isAuto',[1,true]]])
Z([[6],[[7],[3,'item']],[3,'boardName']])
Z([[6],[[7],[3,'item']],[3,'boardSales']])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'boardData']],[3,'boardItems']],[3,'length']],[1,4]],[[7],[3,'showingScrollMask']]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_111_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_111_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_111=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_111=true;
var x=['./maicai/pages/maicai/components/categoryBoardArea/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_111_1()
var aTTB=_v()
_(r,aTTB)
if(_oz(z,0,e,s,gg)){aTTB.wxVkey=1
var tUTB=_mz(z,'mv-component',['bindmvReport',1,'mvBid',1],[],e,s,gg)
var eVTB=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var oXTB=_mz(z,'scroll-view',['bind:scroll',5,'class',1,'scrollX',2],[],e,s,gg)
var xYTB=_v()
_(oXTB,xYTB)
var oZTB=function(c2TB,f1TB,h3TB,gg){
var c5TB=_mz(z,'view',['catchtap',11,'class',1,'data-mcindex',2,'data-mcparam',3],[],c2TB,f1TB,gg)
var o6TB=_mz(z,'mv-component',['bindmvReport',15,'mvBid',1,'mvLxParams',2],[],c2TB,f1TB,gg)
var t9TB=_mz(z,'bitc-image',['class',18,'mode',1,'src',2,'webpConf',3],[],c2TB,f1TB,gg)
_(o6TB,t9TB)
var l7TB=_v()
_(o6TB,l7TB)
if(_oz(z,22,c2TB,f1TB,gg)){l7TB.wxVkey=1
}
var a8TB=_v()
_(o6TB,a8TB)
if(_oz(z,23,c2TB,f1TB,gg)){a8TB.wxVkey=1
}
l7TB.wxXCkey=1
a8TB.wxXCkey=1
_(c5TB,o6TB)
_(h3TB,c5TB)
return h3TB
}
xYTB.wxXCkey=4
_2z(z,9,oZTB,e,s,gg,xYTB,'item','index','index')
_(eVTB,oXTB)
var bWTB=_v()
_(eVTB,bWTB)
if(_oz(z,24,e,s,gg)){bWTB.wxVkey=1
}
bWTB.wxXCkey=1
_(tUTB,eVTB)
_(aTTB,tUTB)
}
aTTB.wxXCkey=1
aTTB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_111";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_111();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/pages/maicai/components/categoryBoardArea/index.wxml'] = [$gwx61_XC_111, './maicai/pages/maicai/components/categoryBoardArea/index.wxml'];else __wxAppCode__['maicai/pages/maicai/components/categoryBoardArea/index.wxml'] = $gwx61_XC_111( './maicai/pages/maicai/components/categoryBoardArea/index.wxml' );
	;__wxRoute = "maicai/pages/maicai/components/categoryBoardArea/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/pages/maicai/components/categoryBoardArea/index.js";define("maicai/pages/maicai/components/categoryBoardArea/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../mt-app-adaptor").getApp,e=(0,require("../../../../npm/@babel/runtime/helpers/interopRequireDefault.js").default)(require("../../../../npm/@babel/runtime/helpers/extends.js")),t=require("../../../../utils/component.js"),i=a();t(new function(){this.methods={onMvReport:function(a){var e,t,o=null==i||null===(e=i.page())||void 0===e||null===(t=e.data)||void 0===t?void 0:t.__mvHandler;if("function"==typeof o){var r;if(!(null==a||null===(r=a.detail)||void 0===r?void 0:r.mvBid))return;o(a)}},handleListScroll:function(a){var e=this,t=a.detail,i=t.scrollLeft,o=t.scrollWidth;this.createSelectorQuery().select(".category-board-area-container").boundingClientRect().exec((function(a){var t=o-(a[0].width+i)>=20;t!==e.data.showingScrollMask&&e.setData({showingScrollMask:t})}))},onSkuMvReport:function(a){var e,t;if(null==a?void 0:a.detail){var o=null==i||null===(e=i.page())||void 0===e||null===(t=e.data)||void 0===t?void 0:t.__mvHandler;if("function"==typeof o){var r=a.detail,l=r.mvBid,n=r.mvLxParams;if(!l||!n)return;var d={index_id:n.index,list_id:n.boardId,list_name:n.boardName};Object.assign(a.detail,{mvLxParams:d}),o(a)}}},onTapMore:function(){i.$lxLog.mc("b_chaoshi_m0prd4g8_mc"),this.handleJump()},onTapSku:function(a){try{var t=a.currentTarget.dataset.mcparam||{},o=a.currentTarget.dataset.mcindex,r=t.boardId,l={index_id:o,list_id:r,list_name:t.boardName};i.$lxLog.setLxTag("chaoshi",{c_ey7o4dd:(0,e.default)({bid:"b_chaoshi_cbduxku3_mc"},l)}),i.$lxLog.mc("b_chaoshi_cbduxku3_mc",l),this.handleJump(""+r)}catch(a){console.error(a)}},genBoardData:function(a){var e,t,i,o=null==a||null===(e=a.boardItemVOs)||void 0===e?void 0:e.map((function(a){var e,t,i,o,r=(null==a?void 0:a.boardId)||0,l=(null==a||null===(e=a.skuItems)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.picUrl)||"",n=(null==a||null===(i=a.boardHomepageTitle)||void 0===i?void 0:i.text)||"",d=(null==a||null===(o=a.salesVolumeText)||void 0===o?void 0:o.text)||"";return r&&l&&n&&d?{boardId:r,boardPic:l,boardName:n,boardSales:d}:null})).filter((function(a){return!!a})),r=(null==a?void 0:a.headPic)||"",l=(null==a||null===(t=a.jumpUrl)||void 0===t?void 0:t.iretail)||"",n=(null==a||null===(i=a.jumpUrl)||void 0===i?void 0:i.text)||"更多榜单好货",d=(null==o?void 0:o.length)>=4?{titlePic:r,targetUrl:l,targetText:n,boardItems:o||[]}:null;this.setData({boardData:d})},handleJump:function(a){var e;void 0===a&&(a="");var t=null===(e=this.data.boardData)||void 0===e?void 0:e.targetUrl;if(t&&"string"==typeof t){if(a){var o=/(^imaicai\:\/\/.+[\?|\&]url=)(https?.+)(\&.+)/i,r=o.test(t),l=r?o:/(^imaicai\:\/\/.+[\?|\&]url=)(https?.+)/i;t=t.replace(l,(function(e,t,i,o){var l=decodeURIComponent(i),n=l.indexOf("?")>-1?"&":"?",d=encodeURIComponent(""+l+n+"anchor_boardid="+a);return r?""+t+d+o:""+t+d}))}console.log("categoryBoardArea jumpUrl:",t),i.$router.jump(t)}},onTapCategory:function(){i.$lxLog.mc("b_chaoshi_b8aam21c_mc"),this.handleJump()}},this.properties={boardAreaData:{type:Object,observer:function(a){this.genBoardData(a)}}},this.data={showingScrollMask:!0,boardData:{}}});
},{isPage:false,isComponent:true,currentFile:'maicai/pages/maicai/components/categoryBoardArea/index.js'});require("maicai/pages/maicai/components/categoryBoardArea/index.js");