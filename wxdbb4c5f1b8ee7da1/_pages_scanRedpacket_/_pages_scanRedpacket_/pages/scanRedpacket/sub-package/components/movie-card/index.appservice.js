$gwx43_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_2 || [];
function gz$gwx43_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movieBaseCard'])
Z([[6],[[7],[3,'movie']],[3,'img']])
Z([[2,'?:'],[[6],[[7],[3,'movie']],[3,'id']],[1,'onTapNavi'],[1,'doNothing']])
Z([3,'movie-content'])
Z([a,[3,'/pages/movie/movie?movieId\x3d'],[[6],[[7],[3,'movie']],[3,'id']],[3,'\x26preImg\x3d'],z[1],[3,'\x26preName\x3d'],[[6],[[7],[3,'movie']],[3,'nm']]])
Z([[2,'&&'],[[7],[3,'movie']],[[6],[[7],[3,'movie']],[3,'img']]])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'movie']],[3,'nm']],[[6],[[7],[3,'movie']],[3,'enm']]],[[6],[[7],[3,'movie']],[3,'img']]])
Z([[2,'&&'],[[6],[[7],[3,'movie']],[3,'src']],[[6],[[7],[3,'movie']],[3,'dur']]])
Z([[2,'==='],[[7],[3,'templateType']],[1,'movie-card']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'buy_bid',[[7],[3,'buy_bid']]]],[[8],'btn_status',[[6],[[7],[3,'movie']],[3,'btn_status']]]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'wishTap',[1,'wishTap']]],[[8],'cancelWishTap',[1,'cancelWishTap']]])
Z(z[0])
Z([[2,'==='],[[7],[3,'templateType']],[1,'submovie-card']])
Z([[2,'&&'],[[7],[3,'movie']],[[2,'>'],[[6],[[7],[3,'movie']],[3,'id']],[1,0]]])
Z([[9],[[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'wishTap',[1,'wishAndSubscribe']]],[[8],'isTips',[1,true]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_2=true;
var x=['./pages/scanRedpacket/sub-package/components/movie-card/index.wxml'];d_[x[0]]={}
d_[x[0]]["movieBaseCard"]=function(e,s,r,gg){
var z=gz$gwx43_XC_2_1()
var b=x[0]+':movieBaseCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/scanRedpacket/sub-package/components/movie-card/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtap',2,'class',1,'data-url',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,5,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,6,e,s,gg)){fE.wxVkey=1
var cF=_v()
_(fE,cF)
if(_oz(z,7,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_2_1()
var lQB=_n('view')
var aRB=_v()
_(lQB,aRB)
if(_oz(z,8,e,s,gg)){aRB.wxVkey=1
var eTB=_v()
_(aRB,eTB)
var bUB=_oz(z,10,e,s,gg)
var oVB=_gd(x[0],bUB,e_,d_)
if(oVB){
var xWB=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
eTB.wxXCkey=3
oVB(xWB,xWB,eTB,gg)
gg.f=cur_globalf
}
else _w(bUB,x[0],1,1700)
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,11,e,s,gg)){tSB.wxVkey=1
var oXB=_v()
_(tSB,oXB)
if(_oz(z,12,e,s,gg)){oXB.wxVkey=1
var fYB=_v()
_(oXB,fYB)
var cZB=_oz(z,14,e,s,gg)
var h1B=_gd(x[0],cZB,e_,d_)
if(h1B){
var o2B=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
fYB.wxXCkey=3
h1B(o2B,o2B,fYB,gg)
gg.f=cur_globalf
}
else _w(cZB,x[0],1,2317)
}
oXB.wxXCkey=1
}
aRB.wxXCkey=1
tSB.wxXCkey=1
_(r,lQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/scanRedpacket/sub-package/components/movie-card/index.wxml'] = [$gwx43_XC_2, './pages/scanRedpacket/sub-package/components/movie-card/index.wxml'];else __wxAppCode__['pages/scanRedpacket/sub-package/components/movie-card/index.wxml'] = $gwx43_XC_2( './pages/scanRedpacket/sub-package/components/movie-card/index.wxml' );
	;__wxRoute = "pages/scanRedpacket/sub-package/components/movie-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/scanRedpacket/sub-package/components/movie-card/index.js";define("pages/scanRedpacket/sub-package/components/movie-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{templateType:{type:String,value:"movie-card"},movie:{type:Object,value:{}},isUnWish:{type:Boolean,value:!0}},attached:function(){},methods:{wishTap:function(){this.triggerEvent("wishTap")},wishAndSubscribe:function(){this.triggerEvent("wishAndSubTap")},cancelWishTap:function(){wx.hideToast(),wx.showToast({title:"已想看，不能再点啦～",icon:"none",duration:1e3})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/scanRedpacket/sub-package/components/movie-card/index.js'});require("pages/scanRedpacket/sub-package/components/movie-card/index.js");