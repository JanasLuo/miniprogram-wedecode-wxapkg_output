$gwx14_XC_162=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_162 || [];
function gz$gwx14_XC_162_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_162_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_162_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_162_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'performances']],[3,'length']])
Z([3,'page'])
Z([[7],[3,'performances']])
Z([[6],[[7],[3,'item']],[3,'performanceId']])
Z([[10],[[7],[3,'item']]])
Z([3,'theatre'])
Z([[10],[[7],[3,'paging']]])
Z([3,'loading-text'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_162_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_162_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_162=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_162=true;
var x=['./pages/showsubs/venue/list.wxml','./tpl/_theatre','/pages/show/components/tpl/_loading-text','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_162_1()
var oFCC=e_[x[0]].i
var lGCC=e_[x[0]].j
_ai(oFCC,x[1],e_,x[0],1,1)
_ai(oFCC,x[2],e_,x[0],1,31)
var aHCC=_v()
_(r,aHCC)
if(_oz(z,0,e,s,gg)){aHCC.wxVkey=1
var tICC=_mz(z,'scroll-view',['scrollY',-1,'class',1],[],e,s,gg)
var eJCC=_v()
_(tICC,eJCC)
var bKCC=function(xMCC,oLCC,oNCC,gg){
var cPCC=_v()
_(oNCC,cPCC)
var hQCC=_oz(z,5,xMCC,oLCC,gg)
var oRCC=_gd(x[0],hQCC,e_,d_)
if(oRCC){
var cSCC=_1z(z,4,xMCC,oLCC,gg) || {}
var cur_globalf=gg.f
cPCC.wxXCkey=3
oRCC(cSCC,cSCC,cPCC,gg)
gg.f=cur_globalf
}
else _w(hQCC,x[0],1,274)
return oNCC
}
eJCC.wxXCkey=2
_2z(z,2,bKCC,e,s,gg,eJCC,'item','index','{{item.performanceId}}')
var oTCC=_v()
_(tICC,oTCC)
var lUCC=_oz(z,7,e,s,gg)
var aVCC=_gd(x[0],lUCC,e_,d_)
if(aVCC){
var tWCC=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
oTCC.wxXCkey=3
aVCC(tWCC,tWCC,oTCC,gg)
gg.f=cur_globalf
}
else _w(lUCC,x[0],1,331)
_(aHCC,tICC)
}
_ic(x[3],e_,x[0],e,s,r,gg);
aHCC.wxXCkey=1
oFCC.pop()
oFCC.pop()
lGCC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_162";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_162();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/venue/list.wxml'] = [$gwx14_XC_162, './pages/showsubs/venue/list.wxml'];else __wxAppCode__['pages/showsubs/venue/list.wxml'] = $gwx14_XC_162( './pages/showsubs/venue/list.wxml' );
	;__wxRoute = "pages/showsubs/venue/list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/venue/list.js";define("pages/showsubs/venue/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../scripts/location"),a=(e=t)&&e.__esModule?e:{default:e},i=getApp();i.MoviePage({data:{performances:[],paging:{hasMore:!0,pageNo:0,pageSize:20}},onShow:function(){(0,a.default)(this,(function(){this.getFirstPage()}))},_getVenueList:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],a=this.data,n=a.city,o=a.paging,g=o.pageNo,s=o.pageSize;i.request().config("loading",t?1:0).get("/maoyansh/myshow/ajax/hotShop/hotShopList").query({pageNo:g,pageSize:s,performanceNumber:4,sellChannel:7,cityId:n&&n.id}).end().then((function(a){var i=a.body,n=i.code,o=i.data,g=void 0===o?[]:o,s=i.paging,p=i.paging;if(p.pageNo,p.hasMore,e.setData({listLoading:!1}),200===n){var h=t?g:e.data.performances.concat(g);e.setData({performances:h,paging:s})}}))},getFirstPage:function(){this.data.paging.pageNo=1,this._getVenueList(!0)},getNextPage:function(){this.data.paging.pageNo++,this._getVenueList()},onPullDownRefresh:function(){this.getFirstPage()},onReachBottom:function(){this.data.paging.hasMore&&this.getNextPage()},onShareAppMessage:function(){return{title:"【猫眼演出】热门场馆列表",desc:"演出赛事一网打尽，精彩生活现在开始~",path:"/pages/showsubs/venue/list"}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/venue/list.js'});require("pages/showsubs/venue/list.js");