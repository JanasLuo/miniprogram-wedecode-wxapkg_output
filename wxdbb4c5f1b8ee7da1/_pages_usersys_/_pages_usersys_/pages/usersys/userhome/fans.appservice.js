$gwx21_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_0 || [];
function gz$gwx21_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLoad'])
Z([[6],[[7],[3,'exception']],[3,'errMsg']])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z([[6],[[7],[3,'exception']],[3,'visible']])
Z([[7],[3,'index']])
Z([3,'selectTabEvent'])
Z([3,'no-active'])
Z([3,'active-class'])
Z([3,'tab-class'])
Z([3,'tab-number'])
Z([[7],[3,'tabs']])
Z([3,'title-text'])
Z([[9],[[8],'list',[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[[7],[3,'fansList']],[[7],[3,'followList']]]],[[8],'hasMore',[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[[7],[3,'fansMore']],[[7],[3,'hasMore']]]]])
Z([3,'fans-list'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_0=true;
var x=['./pages/usersys/userhome/fans.wxml','./components/_fans-list.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_0_1()
var oD=e_[x[0]].i
var fE=e_[x[0]].j
_ai(oD,x[1],e_,x[0],1,1)
var cF=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,cF)
var hG=_mz(z,'tab',['activeIndex',4,'bind:selectTabEvent',1,'noActiveClass',2,'specialActiveClass',3,'tabClass',4,'tabNumberClass',5,'tabs',6,'tilteClass',7],[],e,s,gg)
_(r,hG)
var oH=_v()
_(r,oH)
var cI=_oz(z,13,e,s,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],1,428)
_ic(x[2],e_,x[0],e,s,r,gg);
oD.pop()
fE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/usersys/userhome/fans.wxml'] = [$gwx21_XC_0, './pages/usersys/userhome/fans.wxml'];else __wxAppCode__['pages/usersys/userhome/fans.wxml'] = $gwx21_XC_0( './pages/usersys/userhome/fans.wxml' );
	;__wxRoute = "pages/usersys/userhome/fans";__wxRouteBegin = true;__wxAppCurrentFile__="pages/usersys/userhome/fans.js";define("pages/usersys/userhome/fans.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp(),a=require("./scripts/_user-home-api"),s=[{name:"粉丝",num:0},{name:"关注",num:0}];t.MoviePage({data:{offset:0,limit:10,hasMore:!1,fansOffset:0,fanLimit:10,fansHasMore:!1,tabs:s,exception:{visible:!1,type:0,errMsg:""}},onLoad:function(t){var a=t.title,s=t.index;wx.setNavigationBarTitle({title:a}),this.getFansList(),this.getFollowList(),this.setData({index:Number(s),exception:{visible:!1,type:0,errMsg:""}})},selectTabEvent:function(t){this.setData({index:t.detail.index})},getFansList:function(t){var i=this;a.fansList(this.data.fansOffset,this.data.fanLimit).then((function(a){var e=i.formatList(a.data.list);s[0].num=a.paging.total;var n=t?[]:i.data.fansList||[];i.setData({fansList:n.concat(e),fansOffset:i.data.fansOffset+i.data.fansLimit,fansHasMore:a.paging.hasMore,tabs:s}),wx.stopPullDownRefresh()})).catch((function(t){i.errorHandlder(t)}))},getFollowList:function(t){var i=this;a.followList(this.data.offset,this.data.limit).then((function(a){var e=i.formatList(a.data.list);s[1].num=a.paging.total;var n=t?[]:i.data.followList||[];i.setData({followList:n.concat(e),offset:i.data.offset+i.data.limit,hasMore:a.paging.hasMore,tabs:s}),wx.stopPullDownRefresh()})).catch((function(t){i.errorHandlder(t)}))},onReachBottom:function(){this.data.fansHasMore&&0===this.data.index&&this.getFansList(),this.data.hasMore&&1===this.data.index&&this.getFollowList()},onPullDownRefresh:function(){0===this.data.index&&(this.setData({fansOffset:0}),this.getFansList(!0)),1===this.data.index&&(this.setData({offset:0}),this.getFollowList(!0))},formatList:function(a){return a.forEach((function(a){a.avatarurl=t.img(a.avatarurl,100,100)})),a},errorHandlder:function(t){this.reportError(t),t&&"networkError"===t.errType?this.setData({exception:{visible:!0,type:2,errMsg:"网络开小差"}}):this.setData({exception:{visible:!0,type:1,errMsg:"抱歉，好像迷路了"}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/usersys/userhome/fans.js'});require("pages/usersys/userhome/fans.js");