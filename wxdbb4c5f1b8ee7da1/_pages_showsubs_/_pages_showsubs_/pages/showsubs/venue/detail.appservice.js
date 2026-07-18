$gwx14_XC_161=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_161 || [];
function gz$gwx14_XC_161_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_161_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_161_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_161_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'venue-detail'])
Z([3,'venue-info-detail'])
Z([[6],[[7],[3,'venue']],[3,'shopBranchName']])
Z([3,'region'])
Z([[6],[[7],[3,'venue']],[3,'shopRegion']])
Z([[6],[[7],[3,'venue']],[3,'shopCategory']])
Z([[6],[[7],[3,'performances']],[3,'length']])
Z([3,'performance'])
Z([[7],[3,'performances']])
Z([[6],[[7],[3,'performance']],[3,'performanceId']])
Z([3,'showItemClickStats'])
Z([[7],[3,'index']])
Z([[7],[3,'performance']])
Z([[10],[[7],[3,'paging']]])
Z([3,'loading-text'])
Z([[7],[3,'showPopup']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_161_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_161_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_161=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_161=true;
var x=['./pages/showsubs/venue/detail.wxml','/pages/show/components/tpl/_loading-text.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_161_1()
var bSBC=e_[x[0]].i
var oTBC=e_[x[0]].j
_ai(bSBC,x[1],e_,x[0],1,1)
var xUBC=_n('view')
_rz(z,xUBC,'class',0,e,s,gg)
var fWBC=_n('view')
_rz(z,fWBC,'class',1,e,s,gg)
var cXBC=_v()
_(fWBC,cXBC)
if(_oz(z,2,e,s,gg)){cXBC.wxVkey=1
}
var hYBC=_n('view')
_rz(z,hYBC,'class',3,e,s,gg)
var oZBC=_v()
_(hYBC,oZBC)
if(_oz(z,4,e,s,gg)){oZBC.wxVkey=1
}
var c1BC=_v()
_(hYBC,c1BC)
if(_oz(z,5,e,s,gg)){c1BC.wxVkey=1
}
oZBC.wxXCkey=1
c1BC.wxXCkey=1
_(fWBC,hYBC)
cXBC.wxXCkey=1
_(xUBC,fWBC)
var o2BC=_n('scroll-view')
o2BC.attr['scrollY']=true
var l3BC=_v()
_(o2BC,l3BC)
if(_oz(z,6,e,s,gg)){l3BC.wxVkey=1
var a4BC=_v()
_(l3BC,a4BC)
var t5BC=function(b7BC,e6BC,o8BC,gg){
var o0BC=_mz(z,'show-item',['bind:showItemClick',10,'index',1,'show',2],[],b7BC,e6BC,gg)
_(o8BC,o0BC)
return o8BC
}
a4BC.wxXCkey=4
_2z(z,8,t5BC,e,s,gg,a4BC,'performance','index','{{performance.performanceId}}')
}
var fACC=_v()
_(o2BC,fACC)
var cBCC=_oz(z,14,e,s,gg)
var hCCC=_gd(x[0],cBCC,e_,d_)
if(hCCC){
var oDCC=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
fACC.wxXCkey=3
hCCC(oDCC,oDCC,fACC,gg)
gg.f=cur_globalf
}
else _w(cBCC,x[0],1,1165)
l3BC.wxXCkey=1
l3BC.wxXCkey=3
_(xUBC,o2BC)
var oVBC=_v()
_(xUBC,oVBC)
if(_oz(z,15,e,s,gg)){oVBC.wxVkey=1
}
oVBC.wxXCkey=1
_(r,xUBC)
_ic(x[2],e_,x[0],e,s,r,gg);
bSBC.pop()
oTBC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_161";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_161();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/venue/detail.wxml'] = [$gwx14_XC_161, './pages/showsubs/venue/detail.wxml'];else __wxAppCode__['pages/showsubs/venue/detail.wxml'] = $gwx14_XC_161( './pages/showsubs/venue/detail.wxml' );
	;__wxRoute = "pages/showsubs/venue/detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/venue/detail.js";define("pages/showsubs/venue/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var o in a)Object.prototype.hasOwnProperty.call(a,o)&&(t[o]=a[o])}return t},a=t(require("../../../scripts/show/user")),o=t(require("../scripts/location")),n=getApp();n.MoviePage({onLoad:function(t){var e=t.shopId;this.user=(0,a.default)(n.$user)||{},this.setData({performances:[],shopId:e,showPopup:!1,paging:{pageNo:0,pageSize:20,hasMore:!0}})},onShow:function(){(0,o.default)(this,(function(){this.getDetail(),this.getFirstPage()}))},getDetail:function(){var t=this,e=this.data,a=e.shopId,o=e.city;n.request().config("loading",1).get("/maoyansh/myshow/ajax/shop/detail").query({shopId:a,cityId:o&&o.id,sellChannel:7}).end().then((function(t){return t.body.data})).then((function(t){return t})).then((function(e){for(var a=new Array(5),o=0,n=e.power;n>=0;n-=10,o++)a[o]=5===n?"half":n>=10?"full":"";/^https?:\/\//i.test(e.postUrl)||(e.postUrl="https:"+e.postUrl),t.setData({stars:a,venue:e,pos:{name:e.shopName,latitude:e.lat,longitude:e.lng,address:e.address}})}))},_getShowList:function(t){var e=this,a=this.data,o=a.shopId,s=a.city,i=a.paging;n.request().config("loading",1).get("/maoyansh/myshow/ajax/shop/performances").query({shopId:o,cityId:s&&s.id,pageNo:i.pageNo,pageSize:i.pageSize,sellChannel:7}).end().then((function(t){return t.body})).then((function(a){var o=a.data,n=a.code,s=a.paging;200===n&&e.setData({listLoading:!1,performances:t?o:e.data.performances.concat(o),paging:s,loadingText:s&&s.hasMore?"正在加载中...":"无更多数据"})}))},togglePopup:function(){this.setData({showPopup:!this.data.showPopup})},onTapAddress:function(t){var a=this.data.pos;a&&(wx.showLoading({title:"正在加载地图..."}),wx.openLocation(e({},a,{success:function(t){wx.hideLoading()}})))},callUp:function(t){var e=this;t.currentTarget.dataset.phone&&wx.makePhoneCall({phoneNumber:t.currentTarget.dataset.phone,success:function(t){e.togglePopup()},fail:function(t){console.log(t.errMsg)}})},onShareAppMessage:function(){var t="/pages/showsubs/venue/detail?shopId="+this.data.shopId;return{title:"【猫眼演出】"+this.data.venue.shopName,desc:"演出赛事一网打尽，精彩生活现在开始~",path:t}},getFirstPage:function(){this.data.paging.pageNo=1,this._getShowList(!0)},getNextPage:function(){this.data.paging.pageNo++,this._getShowList()},onPullDownRefresh:function(){this.getFirstPage()},onReachBottom:function(){this.data.paging.hasMore&&this.getNextPage()},showItemClickStats:function(){}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/venue/detail.js'});require("pages/showsubs/venue/detail.js");