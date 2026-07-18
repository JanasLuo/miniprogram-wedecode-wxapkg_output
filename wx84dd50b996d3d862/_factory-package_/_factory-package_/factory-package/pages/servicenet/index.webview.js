$gwx12_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_45 || [];
function gz$gwx12_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'container flex-column-between'])
Z([1,true])
Z(z[5])
Z([3,'服务网点'])
Z([3,'selectCity'])
Z([3,'location flex-row-between'])
Z([3,'flex-row-between'])
Z([3,'location__icon'])
Z([3,'https://z.autoimg.cn/miniprogram_service/wxapp/brand/camp/icon-gps.png'])
Z([3,'location__current'])
Z([a,[[2,'?:'],[[2,'!'],[[6],[[7],[3,'cityInfo']],[3,'cityid']]],[1,'定位权限未开启'],[[6],[[7],[3,'cityInfo']],[3,'cityname']]]])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([3,'location__explain'])
Z([3,'GPS定位'])
Z([3,'location__arrow__icon'])
Z([3,'https://z.autoimg.cn/miniprogram_service/wxapp/brand/camp/black-arrow.png'])
Z([3,'onReachBottom'])
Z([3,'scroll__view'])
Z(z[5])
Z([3,'scroll__view__block'])
Z([[6],[[7],[3,'dealer']],[3,'list']])
Z([3,'index'])
Z([3,'scroll__view__item inquiry__observer'])
Z([[7],[3,'index']])
Z([3,'inquiryClick'])
Z(z[27])
Z([[7],[3,'item']])
Z([3,'list'])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'dealer']],[3,'list']],[3,'length']],[1,0]],[[6],[[7],[3,'dealer']],[3,'pageEnd']]])
Z([3,'暂无服务网点信息'])
Z([3,'已到底部，去看看其他内容'])
Z([[6],[[7],[3,'dealer']],[3,'pageEnd']])
Z([3,'switchCity'])
Z([3,'selectCityId'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_45=true;
var x=['./factory-package/pages/servicenet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_45_1()
var eNGB=_mz(z,'page-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,eNGB)
var bOGB=_n('view')
_rz(z,bOGB,'class',4,e,s,gg)
var oPGB=_mz(z,'app-navigation',['back',5,'home',1,'title',2],[],e,s,gg)
_(bOGB,oPGB)
var xQGB=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var oRGB=_n('view')
_rz(z,oRGB,'class',10,e,s,gg)
var cTGB=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(oRGB,cTGB)
var hUGB=_n('text')
_rz(z,hUGB,'class',13,e,s,gg)
var oVGB=_oz(z,14,e,s,gg)
_(hUGB,oVGB)
_(oRGB,hUGB)
var fSGB=_v()
_(oRGB,fSGB)
if(_oz(z,15,e,s,gg)){fSGB.wxVkey=1
var cWGB=_n('text')
_rz(z,cWGB,'class',16,e,s,gg)
var oXGB=_oz(z,17,e,s,gg)
_(cWGB,oXGB)
_(fSGB,cWGB)
}
fSGB.wxXCkey=1
_(xQGB,oRGB)
var lYGB=_mz(z,'image',['class',18,'src',1],[],e,s,gg)
_(xQGB,lYGB)
_(bOGB,xQGB)
var aZGB=_mz(z,'scroll-view',['bindscrolltolower',20,'class',1,'scrollY',2],[],e,s,gg)
var t1GB=_n('view')
_rz(z,t1GB,'class',23,e,s,gg)
var b3GB=_v()
_(t1GB,b3GB)
var o4GB=function(o6GB,x5GB,f7GB,gg){
var h9GB=_mz(z,'view',['class',26,'data-index',1],[],o6GB,x5GB,gg)
var o0GB=_mz(z,'outlets-card',['bind:inquiry',28,'data-index',1,'item',2,'pageName',3],[],o6GB,x5GB,gg)
_(h9GB,o0GB)
_(f7GB,h9GB)
return f7GB
}
b3GB.wxXCkey=4
_2z(z,24,o4GB,e,s,gg,b3GB,'item','index','index')
var e2GB=_v()
_(t1GB,e2GB)
if(_oz(z,32,e,s,gg)){e2GB.wxVkey=1
var cAHB=_n('listNodata')
_rz(z,cAHB,'text',33,e,s,gg)
_(e2GB,cAHB)
}
else{e2GB.wxVkey=2
var oBHB=_mz(z,'app-load-more',['endText',34,'loadEnd',1],[],e,s,gg)
_(e2GB,oBHB)
}
e2GB.wxXCkey=1
e2GB.wxXCkey=3
e2GB.wxXCkey=3
_(aZGB,t1GB)
_(bOGB,aZGB)
_(r,bOGB)
var lCHB=_mz(z,'select-city',['bind:select',36,'id',1],[],e,s,gg)
_(r,lCHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_45";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/servicenet/index.wxml'] = [$gwx12_XC_45, './factory-package/pages/servicenet/index.wxml'];else __wxAppCode__['factory-package/pages/servicenet/index.wxml'] = $gwx12_XC_45( './factory-package/pages/servicenet/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['factory-package/pages/servicenet/index.wxss'] = setCssToHead([[2,"./factory-package/styles/common.wxss"],".",[1],"container{height:100vh;overflow:hidden;width:100vw}\n.",[1],"location{box-sizing:border-box;padding:",[0,24]," ",[0,32],";width:100%}\n.",[1],"location__icon{height:",[0,32],";margin-right:",[0,8],";width:",[0,32],"}\n.",[1],"location__current{font-size:",[0,32],";font-weight:500;margin-right:",[0,16],"}\n.",[1],"location__explain{color:#666d7f;font-size:",[0,24],"}\n.",[1],"location__arrow__icon{height:",[0,24],";width:",[0,24],"}\n.",[1],"scroll__view{height:85vh}\n.",[1],"scroll__view__block{box-sizing:border-box;-webkit-flex:1;flex:1;padding:0 ",[0,32],"}\n.",[1],"scroll__view__item{border-bottom:",[0,1]," solid #f1f3f6}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./factory-package/pages/servicenet/index.wxss:1:1)",{path:"./factory-package/pages/servicenet/index.wxss"});
}