$gwx48_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_3 || [];
function gz$gwx48_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'winners']],[3,'length']],[1,0]])
Z([a,[3,'other-prize '],[[2,'&&'],[[2,'!'],[[7],[3,'otherWinners']]],[1,'add-padding']]])
Z([[2,'!=='],[[7],[3,'identity']],[1,1]])
Z([[7],[3,'otherWinners']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_3=true;
var x=['./pages/movie-group/prize/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_3_1()
var l5B=e_[x[0]].j
var a6B=_v()
_(r,a6B)
if(_oz(z,0,e,s,gg)){a6B.wxVkey=1
var t7B=_n('view')
_rz(z,t7B,'class',1,e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,2,e,s,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(t7B,b9B)
if(_oz(z,3,e,s,gg)){b9B.wxVkey=1
}
e8B.wxXCkey=1
b9B.wxXCkey=1
_(a6B,t7B)
}
_ic(x[1],e_,x[0],e,s,r,gg);
a6B.wxXCkey=1
l5B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/movie-group/prize/index.wxml'] = [$gwx48_XC_3, './pages/movie-group/prize/index.wxml'];else __wxAppCode__['pages/movie-group/prize/index.wxml'] = $gwx48_XC_3( './pages/movie-group/prize/index.wxml' );
	;__wxRoute = "pages/movie-group/prize/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/movie-group/prize/index.js";define("pages/movie-group/prize/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,i=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var a=arguments[i];for(var e in a)Object.prototype.hasOwnProperty.call(a,e)&&(t[e]=a[e])}return t},a=require("../scripts/group-request"),e=(t=a)&&t.__esModule?t:{default:t},r=getApp(),n={val_cid:"c_movie_df9g05oq",onLoad:function(t){this.setData(i({},t,{shareInfo:{description:["来拼团吧"],path:"/pages/movie-group/list/index?group_activity_id="+t.group_activity_id},otherWinners:!1,cardOpen:!0})),this.initData()},initData:function(){var t=this,a=this.data,r=a.goods_id,n=a.activity_id,o=this.data,s=o.otherWinners,c=o.cardOpen;e.default.getPrizeInfo({goods_id:r,activity_id:n}).then((function(a){var e=a.share_image,r=(a.share_subtitle,a.share_title),n=a.winners;n&&n.length>2&&(s=!0,c=!1),t.setData(i({},a,{winners:n,otherWinners:s,cardOpen:c,shareInfo:{description:[r],pic:e}}))})).catch((function(i){t.reportError(i),t.backToNullList()}))},changeCardType:function(){var t=this.data.cardOpen;this.setData({cardOpen:!t})},backToNullList:function(){var t=this.data.group_activity_id;r.goto("/pages/movie-group/list/index?nullDate=true&group_activity_id="+t,!0)},statsInfo:function(){},onShareAppMessage:function(){var t=this.data,i=t.shareInfo,a=t.group_activity_id,e=i.description,r=i.pic;return{title:e[0],path:"/pages/movie-group/list/index?group_activity_id="+a,imageUrl:r}}};r.MoviePage(n)}();
},{isPage:true,isComponent:true,currentFile:'pages/movie-group/prize/index.js'});require("pages/movie-group/prize/index.js");