$gwx_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_56 || [];
function gz$gwx_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'feedsList']],[3,'length']],[1,0]])
Z([3,'handleItemClick'])
Z([3,'getFeedsData'])
Z([3,'detail'])
Z([3,'14'])
Z([[7],[3,'next']])
Z([[7],[3,'feedsList']])
Z([1,true])
Z([[7],[3,'resetFeeds']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_56=true;
var x=['./pages/item-detail/components/recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_56_1()
var oLN=_v()
_(r,oLN)
if(_oz(z,0,e,s,gg)){oLN.wxVkey=1
var fMN=_mz(z,'flowview',['bind:itemClick',1,'bind:loadmore',1,'feedsType',2,'gap',3,'hasMore',4,'list',5,'noSkeleton',6,'resetFeeds',7],[],e,s,gg)
_(oLN,fMN)
}
oLN.wxXCkey=1
oLN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item-detail/components/recommend/index.wxml'] = [$gwx_XC_56, './pages/item-detail/components/recommend/index.wxml'];else __wxAppCode__['pages/item-detail/components/recommend/index.wxml'] = $gwx_XC_56( './pages/item-detail/components/recommend/index.wxml' );
	;__wxRoute = "pages/item-detail/components/recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item-detail/components/recommend/index.js";define("pages/item-detail/components/recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[9355],{v1Vs:function(e,t,a){var r=a("3+UJ"),i=((0,r.Zb)("Recommend").printInfo,function(e){var t=e.find((function(e){return e.major}));if(t||e.length>0){var a=t||e[0],r=a.widthSize/a.heightSize,i=352;return r>1.14&&(i=264),r<.89&&(i=440),{url:(null==t?void 0:t.url)||e[0].url,height:i}}return{url:"",height:0}});Component({properties:{itemId:{type:Number,value:0},itemData:{type:Object,value:{}},formScene:{type:String,value:""},resetFeeds:{type:Boolean,value:!1}},data:{feedsList:[],pageNumber:0,nextPageArgs:"",next:!0,continueCount:0},attached:function(){this.getFeedsData()},observers:{resetFeeds:function(){this.setData({pageNumber:0})}},methods:{getFeedsData:function(){var e,t,a=this;(0,r.Up)({api:"mtop.taobao.idle.item.wechat.recommend.list",v:"1.0",data:{itemId:this.properties.itemId,categoryId:(null===(t=null===(e=this.properties.itemData)||void 0===e?void 0:e.itemDO)||void 0===t?void 0:t.categoryId)||"",pageNum:this.data.pageNumber,pageSize:this.data.pageSize||20,formScene:this.data.formScene||"",sellerId:"",topItemIds:""}}).then((function(e){if(e.data){var t=e.data,n=t.cardList,o=t.hasMore,u=0!==(s=n.filter((function(e){return e.cardData.user}))).length&&Array.isArray(s)?s.map((function(e){try{var t=e||{},a=t.cardData,n=t.cardType,o=a||{},u=o.itemId,s=void 0===u?"":u,d=o.title,c=void 0===d?"":d,l=o.image,m=o.price,h=o.user,f=o.targetUrl,p=o.clickParam,g=o.fishTags,v=o.gpsInfo,I=void 0===v?{}:v,b=o.area,y=o.showVideoIcon,D=h.avatar,S=h.userNick,C=void 0===S?"":S,N=h.userId,x=(0,r.mr)(g),T=x.r1,k=x.r2,U=x.r3,w=x.r4,E=i([l]),F=[];return T.forEach((function(e){F.push(e.labelId)})),k.forEach((function(e){F.push(e.labelId)})),U.forEach((function(e){F.push(e.labelId)})),w.forEach((function(e){F.push(e.labelId)})),{itemId:s,title:c,mainPicture:E.url,mainHeight:E.height,r1:T,r2:k,r3:U,r4:w,originPrice:(0,r.T4)(m),price:(0,r.SH)(m),sellerAvatar:D,nickname:C,redirectUrl:f,personalUrl:h.targetUrl,trackParams:p,cardType:n,gpsInfo:I,isVideo:"true"===y,labelIds:F.join(","),userId:N,images:[l],area:b}}catch(e){return{cardType:"hide"}}})).filter((function(e){return"hide"!==e.cardType&&!(0,r.x5)(e)&&!!e.itemId})):[];a.setData({feedsList:u,pageNumber:a.data.pageNumber+1,next:o},(function(){u.length<6?a.data.continueCount<3&&o?(a.data.continueCount+=1,setTimeout((function(){a.getFeedsData()}),400)):(a.setData({next:!1}),a.data.continueCount=0):a.data.continueCount=0}))}var s})).catch((function(e){a.setData({feedsList:[],hasMore:!1})}))},handleItemClick:function(e){this.triggerEvent("itemClick",e.detail)}}})}},function(e){e.O(0,[9986,2993],(function(){return"v1Vs",e(e.s="v1Vs")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'pages/item-detail/components/recommend/index.js'});require("pages/item-detail/components/recommend/index.js");