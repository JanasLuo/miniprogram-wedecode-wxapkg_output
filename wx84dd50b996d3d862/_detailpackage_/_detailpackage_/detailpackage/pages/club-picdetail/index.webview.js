$gwx7_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_36 || [];
function gz$gwx7_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'forwardInfo']]],[[6],[[7],[3,'forwardInfo']],[3,'imageUrl']]],[[7],[3,'memberInfo']]])
Z([[6],[[7],[3,'memberInfo']],[3,'nickname']])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[6],[[7],[3,'memberInfo']],[3,'viewCountNum']])
Z([1,true])
Z(z[4])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'forwardInfo']],[[6],[[7],[3,'forwardInfo']],[3,'title']]],[[6],[[7],[3,'forwardInfo']],[3,'title']],[1,'']])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[7],[3,'articleError']])
Z(z[10])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[2,'>'],[[6],[[7],[3,'sliderList']],[3,'length']],[1,0]])
Z([3,'slider-box'])
Z([3,'sliderChange'])
Z([3,'slider'])
Z([[7],[3,'sliderStyle']])
Z([[7],[3,'sliderList']])
Z([3,'index'])
Z([3,'slider__item'])
Z([3,'slider__item__image'])
Z(z[4])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'imgurl']],[[6],[[7],[3,'item']],[3,'imgUrl']]])
Z([[6],[[7],[3,'item']],[3,'styleText']])
Z([3,'slider-dots'])
Z(z[18])
Z(z[19])
Z([a,[3,'slider__dot '],[[2,'||'],[[2,'!=='],[[7],[3,'sliderCurrent']],[[7],[3,'index']]],[1,'slider__dot--active']]])
Z([[7],[3,'objectid']])
Z([[7],[3,'memberInfo']])
Z([3,'content-box'])
Z([3,'content-detail'])
Z(z[32])
Z([a,[[7],[3,'contentInfo']]])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_36=true;
var x=['./detailpackage/pages/club-picdetail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_36_1()
var oJEB=_v()
_(r,oJEB)
if(_oz(z,0,e,s,gg)){oJEB.wxVkey=1
var oLEB=_mz(z,'interactive-forward',['authorName',1,'cover',1,'viewCount',2],[],e,s,gg)
_(oJEB,oLEB)
}
var lMEB=_mz(z,'app-navigation',['back',4,'home',1,'title',2],[],e,s,gg)
_(r,lMEB)
var aNEB=_mz(z,'app-loading',['bind:reload',7,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,aNEB)
var cKEB=_v()
_(r,cKEB)
if(_oz(z,10,e,s,gg)){cKEB.wxVkey=1
var tOEB=_n('app-nodata')
_rz(z,tOEB,'text',11,e,s,gg)
_(cKEB,tOEB)
}
else{cKEB.wxVkey=2
var ePEB=_n('view')
_rz(z,ePEB,'hidden',12,e,s,gg)
var bQEB=_v()
_(ePEB,bQEB)
if(_oz(z,13,e,s,gg)){bQEB.wxVkey=1
var oREB=_n('view')
_rz(z,oREB,'class',14,e,s,gg)
var xSEB=_mz(z,'swiper',['bindchange',15,'class',1,'style',2],[],e,s,gg)
var oTEB=_v()
_(xSEB,oTEB)
var fUEB=function(hWEB,cVEB,oXEB,gg){
var oZEB=_n('swiper-item')
_rz(z,oZEB,'class',20,hWEB,cVEB,gg)
var l1EB=_mz(z,'image',['class',21,'lazyLoad',1,'src',2,'style',3],[],hWEB,cVEB,gg)
_(oZEB,l1EB)
_(oXEB,oZEB)
return oXEB
}
oTEB.wxXCkey=2
_2z(z,18,fUEB,e,s,gg,oTEB,'item','index','index')
_(oREB,xSEB)
var a2EB=_n('view')
_rz(z,a2EB,'class',25,e,s,gg)
var t3EB=_v()
_(a2EB,t3EB)
var e4EB=function(o6EB,b5EB,x7EB,gg){
var f9EB=_n('view')
_rz(z,f9EB,'class',28,o6EB,b5EB,gg)
_(x7EB,f9EB)
return x7EB
}
t3EB.wxXCkey=2
_2z(z,26,e4EB,e,s,gg,t3EB,'item','index','index')
_(oREB,a2EB)
_(bQEB,oREB)
}
var c0EB=_mz(z,'article-author',['bizId',29,'memberInfo',1],[],e,s,gg)
_(ePEB,c0EB)
var hAFB=_n('view')
_rz(z,hAFB,'class',31,e,s,gg)
var oBFB=_n('view')
_rz(z,oBFB,'id',32,e,s,gg)
var cCFB=_n('text')
_rz(z,cCFB,'class',33,e,s,gg)
var oDFB=_oz(z,34,e,s,gg)
_(cCFB,oDFB)
_(oBFB,cCFB)
_(hAFB,oBFB)
_(ePEB,hAFB)
bQEB.wxXCkey=1
_(cKEB,ePEB)
}
var lEFB=_n('app-guide-addrule')
_(r,lEFB)
var aFFB=_n('app-privacy-setting')
_rz(z,aFFB,'id',35,e,s,gg)
_(r,aFFB)
oJEB.wxXCkey=1
oJEB.wxXCkey=3
cKEB.wxXCkey=1
cKEB.wxXCkey=3
cKEB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/club-picdetail/index.wxml'] = [$gwx7_XC_36, './detailpackage/pages/club-picdetail/index.wxml'];else __wxAppCode__['detailpackage/pages/club-picdetail/index.wxml'] = $gwx7_XC_36( './detailpackage/pages/club-picdetail/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['detailpackage/pages/club-picdetail/index.wxss'] = setCssToHead(["body{background-color:#fff}\n.",[1],"slider,.",[1],"slider-box,.",[1],"slider__item,.",[1],"slider__item__image{width:100%}\n.",[1],"slider-dots{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,46],";-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"slider__dot{background-color:#d8d8d8;border-radius:",[0,4],";height:",[0,8],";transition:all .4s;width:",[0,8],"}\n.",[1],"slider__dot+.",[1],"slider__dot{margin-left:",[0,8],"}\n.",[1],"slider__dot--active{background-color:#666d7f;height:",[0,14],"}\n.",[1],"content-box{box-sizing:border-box;padding:",[0,16]," ",[0,40]," ",[0,64],"}\n.",[1],"content-detail{color:#111e36;font-size:",[0,36],";line-height:",[0,58],"}\n.",[1],"content-overflow .",[1],"content-detail-hide{-webkit-line-clamp:11;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden;text-overflow:ellipsis}\n.",[1],"switch-button{color:#111e36;font-size:",[0,36],";font-weight:700;line-height:",[0,50],";padding:",[0,8]," 0;width:",[0,80],"}\n.",[1],"location-info{background:url(\x22https://www3.autoimg.cn/lightapp/g3/M06/9A/C7/autohomecar__ChcCRV45ICmAU_wUAAABH-TXxmk546.png\x22) no-repeat;background-size:",[0,24]," ",[0,24],";color:#7e8da6;font-size:",[0,24],";height:",[0,24],";margin:0 ",[0,40]," ",[0,32],";padding-left:",[0,32],"}\n.",[1],"tags-box{padding:0 ",[0,40]," ",[0,48],"}\n.",[1],"tag__item{-webkit-align-items:center;align-items:center;border-radius:",[0,20],";box-sizing:border-box;display:-webkit-inline-flex;display:inline-flex;font-size:",[0,24],";margin-right:",[0,20],";margin-top:",[0,20],";padding:",[0,8]," ",[0,16]," ",[0,8]," ",[0,10],"}\n.",[1],"tag__item__icon{display:inline-block;height:",[0,24],";margin-right:",[0,6],";-webkit-transform:translateY(",[0,3],");transform:translateY(",[0,3],");width:",[0,24],"}\n.",[1],"tag__item.",[1],"blue{background:rgba(60,120,255,.1);color:#3c78ff}\n.",[1],"tag__item.",[1],"blue .",[1],"tag__item__icon{background:url(\x22https://www3.autoimg.cn/lightapp/g28/M01/92/ED/autohomecar__ChsEfV45DwiAWECVAAABnOe5hPc555.png\x22) no-repeat;background-size:100%}\n.",[1],"tag__item.",[1],"orange{background:rgba(249,113,44,.1);color:#f9712c}\n.",[1],"tag__item.",[1],"orange .",[1],"tag__item__icon{background:url(\x22https://www3.autoimg.cn/lightapp/g25/M09/F4/FC/autohomecar__ChcCr145DwiANizqAAABi3JV_XM462.png\x22) no-repeat;background-size:100%}\n.",[1],"recommend-list,.",[1],"recommend-series{border-top:",[0,10]," solid rgba(230,235,245,.3)}\n.",[1],"recommend-list{box-sizing:border-box;padding:0 ",[0,20],"}\n.",[1],"recommend__title{color:#111e36;font-size:",[0,40],";font-weight:700;padding:",[0,32]," ",[0,20],"}\n.",[1],"wx-ad-option{margin:0 auto;padding:",[0,20]," 0;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./detailpackage/pages/club-picdetail/index.wxss:1:1)",{path:"./detailpackage/pages/club-picdetail/index.wxss"});
}