$gwx14_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_32 || [];
function gz$gwx14_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_32=true;
var x=['./pages/showsubs/comments/list.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_32_1()
var oLL=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
oLL.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/comments/list.wxml'] = [$gwx14_XC_32, './pages/showsubs/comments/list.wxml'];else __wxAppCode__['pages/showsubs/comments/list.wxml'] = $gwx14_XC_32( './pages/showsubs/comments/list.wxml' );
	;__wxRoute = "pages/showsubs/comments/list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/comments/list.js";define("pages/showsubs/comments/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function i(t,i,e){"prod"!==u.getApiEnv()&&l.test(t)&&(t=t.replace(l,"h5.51ping.com"));var r=t,o=i.locationCity,g=wx.getStorageSync("stats_uuid");if(r=(r=r.replace(/[&?]adTitle=[^?&]*/,"")).replace(/[&?]adSubTitle=[^?&]*/,""),a.test(r)||(r+=(s.test(r)?"&":"?")+"_from=miniProgram_movieshow"),e.openId&&(r+="&_openId="+e.openId),e.token&&(r+="&_token="+e.token),o&&o.id&&(r+="&_cityId="+o.id+"&cityId="+o.id+"&ci="+o.id),o&&o.lat&&(r+="&_lat="+o.lat+"&lat="+o.lat),o&&o.lng&&(r+="&_lng="+o.lng+"&lng="+o.lng),u.$uuidV2&&(r+="&_uuid="+u.$uuidV2),g&&(r+="&uuid="+g),c){var f=n.default.parseUrl(r),h=f.uri,p=f.query,m=f.hash;p.isshowgray=!0,r=n.default.stringify(h,p,m)}if(d){var y=n.default.parseUrl(r),_=y.uri,v=y.query,I=y.hash;v.isshow2gray=!0,r=n.default.stringify(_,v,I)}return r}var e=t(require("../scripts/location")),r=require("../../../config/show/showConfig"),n=t(require("../scripts/url")),o=require("../../../scripts/config"),u=getApp(),a=/_from/,s=/[?&]\w+=/,l=/h5\.dianping\.com/,c=!!u.$debug&&(0,o.getIsGray)(),d=!!u.$debug&&(0,o.getIsGray2)();u.MoviePage({data:{url:"",imgUrl:""},onLoad:function(t){this.init(t)},init:function(t){var i=this,e=t.id,n=t.type,o="";"list"===n?o=(0,r.getYanchuUrlPrefix)()+"/comments/list/"+e:"myList"===n&&(o=(0,r.getYanchuUrlPrefix)()+"/comments/myList/"+e),u.$user.token?this.goH5({url:o}):u.silentLogin().then((function(t){i.goH5({url:o})})).catch((function(t){i.goH5({url:o})}))},goH5:function(t){var r=t.url;(0,e.default)(this,(function(){this.setData({url:i(decodeURIComponent(r),u.$location,u.$user)})}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/comments/list.js'});require("pages/showsubs/comments/list.js");