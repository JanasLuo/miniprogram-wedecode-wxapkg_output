$gwx14_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_18 || [];
function gz$gwx14_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'navigationBtns']])
Z(z[0])
Z([3,'customNavigtaion'])
Z([1,true])
Z([[7],[3,'navigationBgColor']])
Z([[7],[3,'navigationText']])
Z([a,[3,'brand-page-wrap '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'brandInfo']],[3,'status']],[1,0]],[[7],[3,'unStatus']],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'brandInfo']],[3,'status']],[1,1]])
Z([a,[3,'lisCon '],[[2,'?:'],[[6],[[7],[3,'groupList']],[3,'length']],[1,'paddingTop'],[1,'']]])
Z([[6],[[7],[3,'groupList']],[3,'length']])
Z([3,'getBrandGroupList'])
Z([[7],[3,'groupList']])
Z([[7],[3,'groupPaging']])
Z([[2,'>'],[[7],[3,'allNum']],[1,5]])
Z([3,'show'])
Z([[7],[3,'showList']])
Z([3,'performanceId'])
Z([3,'clickStatus'])
Z(z[3])
Z(z[3])
Z([[7],[3,'show']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'showList']],[3,'length']]],[[6],[[7],[3,'cityShowList']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'cityShowList']],[3,'length']],[[2,'>'],[1,5],[[6],[[7],[3,'showList']],[3,'length']]]])
Z(z[14])
Z([[7],[3,'cityShowList']])
Z(z[16])
Z(z[17])
Z(z[3])
Z(z[3])
Z(z[20])
Z([[2,'&&'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'showList']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'cityShowList']],[3,'length']]]],[[2,'==='],[[6],[[7],[3,'brandInfo']],[3,'status']],[1,1]]],[[2,'==='],[[6],[[7],[3,'brandInfo']],[3,'status']],[1,0]]],[[2,'!'],[[7],[3,'listPending']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'>='],[1,5],[[7],[3,'allNum']]],[[2,'||'],[[6],[[7],[3,'showList']],[3,'length']],[[6],[[7],[3,'cityShowList']],[3,'length']]]],[[2,'!=='],[[6],[[7],[3,'brandInfo']],[3,'status']],[1,0]]])
Z([[2,'>'],[[7],[3,'allNum']],[1,5]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_18=true;
var x=['./pages/showsubs/brand/detail/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_18_1()
var lSG=e_[x[0]].j
var aTG=_mz(z,'customnavigation',['navBgImage',-1,'showBackImage',-1,'customBack',0,'customBtns',1,'id',1,'isDefaultShare',2,'navBgColor',3,'navigationText',4],[],e,s,gg)
_(r,aTG)
var tUG=_n('view')
_rz(z,tUG,'class',6,e,s,gg)
var eVG=_v()
_(tUG,eVG)
if(_oz(z,7,e,s,gg)){eVG.wxVkey=1
var f1G=_n('view')
_rz(z,f1G,'class',8,e,s,gg)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,9,e,s,gg)){c2G.wxVkey=1
var c5G=_mz(z,'group-list',['bind:list',10,'groupList',1,'groupPaging',2],[],e,s,gg)
_(c2G,c5G)
}
var h3G=_v()
_(f1G,h3G)
if(_oz(z,13,e,s,gg)){h3G.wxVkey=1
}
var o6G=_v()
_(f1G,o6G)
var l7G=function(t9G,a8G,e0G,gg){
var oBH=_mz(z,'show-item',['bind:showItemClick',17,'isBrandPage',1,'isCalendarPage',2,'show',3],[],t9G,a8G,gg)
_(e0G,oBH)
return e0G
}
o6G.wxXCkey=4
_2z(z,15,l7G,e,s,gg,o6G,'show','index','performanceId')
var o4G=_v()
_(f1G,o4G)
if(_oz(z,21,e,s,gg)){o4G.wxVkey=1
}
c2G.wxXCkey=1
c2G.wxXCkey=3
h3G.wxXCkey=1
o4G.wxXCkey=1
_(eVG,f1G)
var oZG=_v()
_(eVG,oZG)
if(_oz(z,22,e,s,gg)){oZG.wxVkey=1
var xCH=_v()
_(oZG,xCH)
var oDH=function(cFH,fEH,hGH,gg){
var cIH=_mz(z,'show-item',['bind:showItemClick',26,'isBrandPage',1,'isCalendarPage',2,'show',3],[],cFH,fEH,gg)
_(hGH,cIH)
return hGH
}
xCH.wxXCkey=4
_2z(z,24,oDH,e,s,gg,xCH,'show','index','performanceId')
}
oZG.wxXCkey=1
oZG.wxXCkey=3
}
var bWG=_v()
_(tUG,bWG)
if(_oz(z,30,e,s,gg)){bWG.wxVkey=1
}
var oXG=_v()
_(tUG,oXG)
if(_oz(z,31,e,s,gg)){oXG.wxVkey=1
}
var xYG=_v()
_(tUG,xYG)
if(_oz(z,32,e,s,gg)){xYG.wxVkey=1
}
eVG.wxXCkey=1
eVG.wxXCkey=3
bWG.wxXCkey=1
oXG.wxXCkey=1
xYG.wxXCkey=1
_(r,tUG)
_ic(x[1],e_,x[0],e,s,r,gg);
lSG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/brand/detail/index.wxml'] = [$gwx14_XC_18, './pages/showsubs/brand/detail/index.wxml'];else __wxAppCode__['pages/showsubs/brand/detail/index.wxml'] = $gwx14_XC_18( './pages/showsubs/brand/detail/index.wxml' );
	;__wxRoute = "pages/showsubs/brand/detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/brand/detail/index.js";define("pages/showsubs/brand/detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var n=t.apply(this,arguments);return new Promise((function(t,e){return function a(r,i){try{var o=n[r](i),s=o.value}catch(t){return void e(t)}if(!o.done)return Promise.resolve(s).then((function(t){a("next",t)}),(function(t){a("throw",t)}));t(s)}("next")}))}}var n,e=require("../../../../scripts/show/user"),a=(n=e)&&n.__esModule?n:{default:n},r=getApp();r.MoviePage({val_cid:"c_movie_jalgl82i",data:{brandId:void 0,brandInfo:{},showList:[],allNum:0,cityShowList:[],navigationBtns:[],navigationText:"品牌主页",navigationBgColor:"#000000;",showFlag:0,cityId:10,listPending:!0,groupList:[],groupPaging:null,pageNo:1},onLoad:function(n){var e=this;return t(regeneratorRuntime.mark((function t(){var i,o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=n.id,t.next=3,e.getLocation();case 3:return o=t.sent,e.setData({brandId:i,cityId:o}),e.user=(0,a.default)(r.$user)||{},wx.showToast({icon:"loading",title:"小喵努力加载中"}),t.next=9,e.getBrandProjectList();case 9:e.getBrandDetail(),e.getBrandGroupList(),e.initShareBtn(),wx.hideToast();case 13:case"end":return t.stop()}}),t,e)})))()},getLocation:function(){var n=this;return t(regeneratorRuntime.mark((function t(){var e,a,i,o,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if((e=r.models.location.get()||{}).city||e.locationCity){t.next=4;break}return t.next=4,r.models.location.fetch();case 4:return a=r.$location,i=a.city,o=a.locationCity,s=i||o||{},t.abrupt("return",s.id||0);case 7:case"end":return t.stop()}}),t,n)})))()},getBrandGroupList:function(){var t=this;r.request().get("/maoyansh/myshow/ajax/recommend/brand/groupPurchase/list").query({sellChannel:7,token:this.user.token,cityId:this.data.cityId,_needLatLng:!0,brandId:this.data.brandId,pageNo:this.data.pageNo,pageSize:20}).end().then((function(t){return t.body})).then((function(n){var e=n.data,a=n.code,r=n.paging;if(200===a&&e){var i=t.data.groupList.concat(e);t.setData({groupList:i,groupPaging:r,pageNo:t.data.pageNo++})}})).catch((function(t){return{code:500,data:[]}}))},initShareBtn:function(){var t="right: 222rpx",n=40,e=26;if("function"==typeof wx.getMenuButtonBoundingClientRect){var a=wx.getMenuButtonBoundingClientRect();a&&a.left&&(a.top&&(e=a.top),a.height&&(n=a.height/4*5),a.left&&(t="left: "+(a.left-n-6)+"px"))}this.setData({navigationBtns:[{id:1,extraStyle:"background-color: transparent!important;background: url(https://p0.meituan.net/scarlett/23db76ca05fc05f448562626ea46b99e520.png) center no-repeat;background-size: 32rpx;position: absolute; "+t+";top: "+e+"px;box-sizing:border-box;width: "+n+"px;height: 32px;border-radius: 32rpx;display: flex;justify-content:center;align-items:center;border:1rpx solid rgba(211,211,211,0.3);"}]})},getBrandDetail:function(){var t=this;r.request().get("/maoyansh/myshow/ajax/brand/"+this.data.brandId).query({sellChannel:7,token:this.user.token,_needLatLng:!0}).end().then((function(t){return t.body})).then((function(n){var e=n.data;200===n.code&&e&&(e.status=e.status?1:0,e.brandLogoUrl=e.brandLogoUrl?r.img(e.brandLogoUrl,{w:200,h:200}):e.brandLogoUrl,e.brandImageUrl=e.brandImageUrl?r.img(e.brandImageUrl,{w:750,h:420}):e.brandImageUrl,t.setData({brandInfo:e}))})).catch((function(t){return{code:500,data:[]}}))},getBrandProjectList:function(){var t=this;r.request().get("/maoyansh/myshow/ajax/performances/0;st=4;p=1;s=20").query({brandId:this.data.brandId,cityId:this.data.cityId,_needLatLng:!0}).end().then((function(t){return t.body})).then((function(n){var e=n.data,a=n.code;n.paging,200===a&&e||t.setData({listPending:!1}),e.forEach((function(t,n){t.posterUrl=t.posterUrl||"https://p0.meituan.net/myvideodistribute/96c418c85d3735b8b54507ce7fbd17432789.png"}));var r=[],i=[];e.forEach((function(n){1===n.isCurrentCity?r.push(n):i.push(n),t.stats("view","b_movie_9neuo6f2_mv",{brand_id:t.data.brandId,performance_id:n.performanceId})})),t.setData({allNum:r.length+i.length}),r.length+i.length>5&&t.stats("view","b_movie_cwtutkmh_mv");var o=r.slice(0,5);t.setData({showList:o,cityShowList:i.slice(0,5-o.length),listPending:!1})})).catch((function(t){return{code:500,data:[]}}))},gotoIndex:function(){r.goto("/pages/show/index/index")},gotoList:function(){this.stats("b_movie_cwtutkmh_mc"),r.goto("/pages/showsubs/brand/list/index?id="+this.data.brandId)},clickStatus:function(t){var n=t.detail;this.stats("b_movie_9neuo6f2_mc",{performance_id:n.performanceId,brand_id:this.data.brandId})},onShareAppMessage:function(){var t="/pages/showsubs/brand/detail/index?id="+this.data.brandId;return{title:this.data.brandInfo.brandName,imageUrl:r.img(this.data.brandInfo.brandLogoUrl,{w:400,h:320}),path:t}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/brand/detail/index.js'});require("pages/showsubs/brand/detail/index.js");