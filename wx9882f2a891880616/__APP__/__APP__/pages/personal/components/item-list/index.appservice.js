$gwx_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_74 || [];
function gz$gwx_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'inited']],[[2,'==='],[[7],[3,'feedsCount']],[1,0]]])
Z([[7],[3,'self']])
Z([[2,'||'],[[2,'!'],[[7],[3,'inited']]],[[2,'&&'],[[7],[3,'inited']],[[2,'>'],[[7],[3,'feedsCount']],[1,0]]]])
Z([3,'item-list'])
Z([[2,'&&'],[[7],[3,'itemGroupList']],[[6],[[7],[3,'itemGroupList']],[3,'length']]])
Z([[7],[3,'itemGroupList']])
Z([3,'groupId'])
Z([3,'handleItemTabChange'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'itemTabIndex']],[[7],[3,'index']]],[1,'item-group-item item-group-item-active'],[1,'item-group-item']])
Z([[6],[[7],[3,'item']],[3,'groupId']])
Z([[6],[[7],[3,'item']],[3,'groupName']])
Z([[7],[3,'index']])
Z([3,'item-clk'])
Z([3,'item-clk-args'])
Z([3,'item-exp'])
Z([3,'item-exp-args'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'requestIng']]],[[2,'>'],[[7],[3,'itemTabIndex']],[1,0]]],[[2,'==='],[[6],[[7],[3,'itemList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'tabSticky']],[[7],[3,'itemGroupList']]],[[6],[[7],[3,'itemGroupList']],[3,'length']]])
Z([[2,'||'],[[7],[3,'requestIng']],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'requestIng']]],[[7],[3,'itemList']]],[[2,'>'],[[6],[[7],[3,'itemList']],[3,'length']],[1,0]]]])
Z([3,'handleItemClick'])
Z([3,'fetchData'])
Z([3,'personal'])
Z([3,'14'])
Z([[7],[3,'nextPage']])
Z([[7],[3,'itemList']])
Z([[7],[3,'resetFeeds']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_74=true;
var x=['./pages/personal/components/item-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_74_1()
var hOU=_v()
_(r,hOU)
if(_oz(z,0,e,s,gg)){hOU.wxVkey=1
var cQU=_v()
_(hOU,cQU)
if(_oz(z,1,e,s,gg)){cQU.wxVkey=1
}
cQU.wxXCkey=1
}
var oPU=_v()
_(r,oPU)
if(_oz(z,2,e,s,gg)){oPU.wxVkey=1
var oRU=_n('view')
_rz(z,oRU,'class',3,e,s,gg)
var lSU=_v()
_(oRU,lSU)
if(_oz(z,4,e,s,gg)){lSU.wxVkey=1
var bWU=_v()
_(lSU,bWU)
var oXU=function(oZU,xYU,f1U,gg){
var h3U=_mz(z,'view',['bindtap',7,'class',1,'data-groupid',2,'data-groupname',3,'data-index',4],[],oZU,xYU,gg)
var o4U=_mz(z,'tracker',['clkArg1',12,'clkArgs',1,'expArg1',2,'expArgs',3],[],oZU,xYU,gg)
_(h3U,o4U)
_(f1U,h3U)
return f1U
}
bWU.wxXCkey=4
_2z(z,5,oXU,e,s,gg,bWU,'item','index','groupId')
}
var aTU=_v()
_(oRU,aTU)
if(_oz(z,16,e,s,gg)){aTU.wxVkey=1
}
var tUU=_v()
_(oRU,tUU)
if(_oz(z,17,e,s,gg)){tUU.wxVkey=1
}
var eVU=_v()
_(oRU,eVU)
if(_oz(z,18,e,s,gg)){eVU.wxVkey=1
var c5U=_mz(z,'flow-view',['bind:itemClick',19,'bind:loadmore',1,'feedsType',2,'gap',3,'hasMore',4,'list',5,'resetFeeds',6],[],e,s,gg)
_(eVU,c5U)
}
lSU.wxXCkey=1
lSU.wxXCkey=3
aTU.wxXCkey=1
tUU.wxXCkey=1
eVU.wxXCkey=1
eVU.wxXCkey=3
_(oPU,oRU)
}
hOU.wxXCkey=1
oPU.wxXCkey=1
oPU.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/personal/components/item-list/index.wxml'] = [$gwx_XC_74, './pages/personal/components/item-list/index.wxml'];else __wxAppCode__['pages/personal/components/item-list/index.wxml'] = $gwx_XC_74( './pages/personal/components/item-list/index.wxml' );
	;__wxRoute = "pages/personal/components/item-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/personal/components/item-list/index.js";define("pages/personal/components/item-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[2620],{V287:function(e,t,i){var a=i("BDsD"),r=i("3+UJ"),n=((0,r.Zb)("Personal").printInfo,function(e){if(e.picUrl){var t=e.width/e.height,i=352;return t>1.14&&(i=264),t<.89&&(i=440),{url:e.picUrl,height:i}}return{url:"",height:0}});(0,r.Zb)("personal").printInfo,Component({properties:{userId:{type:Number,value:0},tabSticky:{type:Boolean,value:!1},topDistance:{type:Number,value:176},self:{type:Boolean,value:!1},formScene:{type:String,value:""}},data:{itemGroupList:{},itemList:[],itemTabIndex:0,pageNumber:1,fetchReqData:{pageSize:20},nextPage:!0,requestIng:!1,resetFeeds:!1,inited:!1,feedsCount:0},attached:function(){this.fetchData()},methods:{handleItemTabChange:function(e){var t=this,i=e.currentTarget.dataset,a=i.index,r=i.groupname,n=i.groupid;a!==this.data.itemTabIndex&&(this.trackerReport("clk","/idleFishWechatMiniProgram.pageSellerHome.wxMini_pageSellerHome_itemcategoryClk"),this.setData({itemTabIndex:a,pageNumber:1,fetchReqData:{pageSize:20,groupName:r,groupId:n},itemList:[],resetFeeds:!this.data.resetFeeds,nextPage:!0},(function(){t.fetchData()})))},fetchData:function(){var e=this;if(!this.data.requestIng&&this.data.nextPage){var t=(0,a.pi)({userId:this.properties.userId,pageNumber:this.data.pageNumber},this.data.fetchReqData);1!==this.data.pageNumber||this.data.fetchReqData.groupId?t.needGroupInfo=!1:t.needGroupInfo=!0,this.setData({requestIng:!0}),(0,r.Up)({api:"mtop.idle.wx.xyh.item.list",v:"1.0",data:t}).then((function(i){var a,s=i.data;s.itemGroupList&&e.trackerReport("exp","/idleFishWechatMiniProgram.pageSellerHome.wxMini_pageSellerHome_itemcategoryExp"),e.setData({itemGroupList:s.itemGroupList,itemList:(a=s.cardList,0!==a.length&&Array.isArray(a)?a.map((function(e){try{var t=e||{},i=t.cardData,a=t.cardType,s=i||{},p=s.id,o=void 0===p?"":p,d=s.title,u=void 0===d?"":d,c=s.picInfo,h=s.priceInfo,m=s.clickParam,l=s.itemLabelDataVO,g=s.gpsInfo,f=void 0===g?{}:g,I=s.itemStatus,x=(0,r.mr)(null==l?void 0:l.labelData),D=n(c);return{itemId:o,title:u,mainPicture:D.url,mainHeight:D.height,r1:x.r1,r2:x.r2,r3:x.r3,r4:x.r4,priceUnit:h.preText,priceUnitEnd:h.priceUnit,originPrice:(0,r.T4)(h.price),price:(0,r.SH)(h.price),redirectUrl:"/pages/item-detail/index?id="+o+"&formScene=personal",trackParams:m,cardType:a,gpsInfo:f,itemStatus:I,isVideo:c.hasVideo,images:[{url:c.picUrl,widthSize:c.width||352,heightSize:c.height||352}]}}catch(e){return{cardType:"hide"}}})).filter((function(e){return"hide"!==e.cardType&&!!e.itemId})):[]),pageNumber:e.data.pageNumber+1,nextPage:s.nextPage,requestIng:!1,feedsCount:e.data.feedsCount+s.cardList.length}),1===t.pageNumber&&e.setData({inited:!0})})).catch((function(){e.setData({requestIng:!1}),1===t.pageNumber&&e.setData({inited:!0})}))}},resetData:function(){this.setData({itemList:[]})},trackerReport:function(e,t,i){void 0===i&&(i={}),i=(0,a.pi)({type:this.properties.self?0:1,userId:this.properties.userId,formScene:this.properties.formScene},i),"clk"===e&&r.ap.clkReport(t,i),"exp"===e&&r.ap.expReport(t,i),"other"===e&&r.ap.otherReport(t,i)},handleItemClick:function(e){this.triggerEvent("itemClick",e.detail)}}})}},function(e){e.O(0,[9986,2993],(function(){return"V287",e(e.s="V287")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'pages/personal/components/item-list/index.js'});require("pages/personal/components/item-list/index.js");