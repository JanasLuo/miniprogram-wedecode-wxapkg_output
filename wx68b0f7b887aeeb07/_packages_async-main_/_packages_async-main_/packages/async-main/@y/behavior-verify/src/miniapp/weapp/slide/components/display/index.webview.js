$gwx58_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_28 || [];
function gz$gwx58_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'component-display'])
Z([a,[3,'height: '],[[2,'/'],[1,280],[[7],[3,'bgWHScale']]],[3,'px;']])
Z([[2,'==='],[[7],[3,'status']],[1,'loading']])
Z([3,'loading'])
Z([[2,'==='],[[7],[3,'status']],[1,'exception']])
Z([3,'component-display__loading'])
Z([3,'top: 50%;left: 50%;transform: translate(-50%, -40rpx);'])
Z([3,'info-o'])
Z([3,'30px'])
Z([3,'加载失败，请重试'])
Z([1,true])
Z([3,'component-display__ready'])
Z([[7],[3,'imgLoading']])
Z(z[3])
Z([[2,'!'],[[7],[3,'imgLoading']]])
Z([3,'handleRefresh'])
Z([3,'component-display__refresh'])
Z([3,'handleBGLoadError'])
Z([3,'handleBGLoad'])
Z([3,'component-display__bg'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'slideData']],[3,'bigUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_28=true;
var x=['./packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/display/index.wxml','./loading.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_28_1()
var o0J=e_[x[0]].i
_ai(o0J,x[1],e_,x[0],1,1)
var lAK=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var aBK=_v()
_(lAK,aBK)
if(_oz(z,2,e,s,gg)){aBK.wxVkey=1
var tCK=_v()
_(aBK,tCK)
var eDK=_oz(z,3,e,s,gg)
var bEK=_gd(x[0],eDK,e_,d_)
if(bEK){
var oFK={}
var cur_globalf=gg.f
tCK.wxXCkey=3
bEK(oFK,oFK,tCK,gg)
gg.f=cur_globalf
}
else _w(eDK,x[0],1,116)
}
else if(_oz(z,4,e,s,gg)){aBK.wxVkey=2
var xGK=_n('view')
_rz(z,xGK,'class',5,e,s,gg)
var oHK=_mz(z,'van-icon',['customStyle',6,'name',1,'size',2],[],e,s,gg)
_(xGK,oHK)
var fIK=_n('text')
var cJK=_oz(z,9,e,s,gg)
_(fIK,cJK)
_(xGK,fIK)
_(aBK,xGK)
}
else{aBK.wxVkey=3
var hKK=_n('view')
_rz(z,hKK,'class',11,e,s,gg)
var oLK=_v()
_(hKK,oLK)
if(_oz(z,12,e,s,gg)){oLK.wxVkey=1
var oNK=_v()
_(oLK,oNK)
var lOK=_oz(z,13,e,s,gg)
var aPK=_gd(x[0],lOK,e_,d_)
if(aPK){
var tQK={}
var cur_globalf=gg.f
oNK.wxXCkey=3
aPK(tQK,tQK,oNK,gg)
gg.f=cur_globalf
}
else _w(lOK,x[0],1,466)
}
var cMK=_v()
_(hKK,cMK)
if(_oz(z,14,e,s,gg)){cMK.wxVkey=1
var eRK=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
_(cMK,eRK)
}
var bSK=_mz(z,'image',['binderror',17,'bindload',1,'class',2,'mode',3,'src',4],[],e,s,gg)
_(hKK,bSK)
var oTK=_n('slot')
_(hKK,oTK)
oLK.wxXCkey=1
cMK.wxXCkey=1
_(aBK,hKK)
}
aBK.wxXCkey=1
aBK.wxXCkey=3
_(r,lAK)
o0J.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/display/index.wxml'] = [$gwx58_XC_28, './packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/display/index.wxml'];else __wxAppCode__['packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/display/index.wxml'] = $gwx58_XC_28( './packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/display/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/display/index.wxss'] = setCssToHead([[2,"./packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/slide-captcha/common.wxss"],".",[1],"component-display{position:relative;box-sizing:border-box;max-height:",[0,316],";margin-bottom:",[0,40],"}\n.",[1],"component-display__loading{position:absolute;width:100%;height:100%;background:#f2f2f2}\n.",[1],"component-display__loading-icon{position:absolute;left:50%;top:50%;transform:translate(-50%,",[0,-60],");background:url(\x22data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAA51BMVEUAAAD////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////uAAD93d3zS0v/8vLwFhbvCgrvBAT/9vb4jo73fn73eHjwGxv//v7/+vr92tr3hYX2amr1ZGT1YWH0TEzzQEDyMzPxKirwERH+7Oz91tb8zMz7v7/7urr7tbX5np7xIyP+4uL6sLD6q6v1Wlr0UVHzRkb5oKD2cXH0V1diGNV2AAAAI3RSTlMA39KRTQkG+fHv7OXi3dXFsZ2UcWhSPx4cFBIBu0VtbCdGuvm/TykAAAK6SURBVFjDxZkHdtswDEBpjXgk3ivyTAo5trx3vOKV3fb+52lrS21TkSBFVS//AP+RAgiQEOFgVOuZihKKhcOxkFLJ1KsGkUfXVAVcKKqmy9jKhXQEGETShbJH3UUuDijx3IWXvWYvgctlVnjnWgiECGlCumIKhEkV+b58FDwQzfOCoYJHVDQ4pSR4Jlli+64TIEHimuW7uQIprm4Y68N8uJG6xlICpEmUKPFNgg+S7lir4AvVlc/gk38yvBgFn0Q/nkL++W0s2oN+EzvXH+oL8Og8mj8ZbICN9sen8+vVwTwxx6qZThyywKV7FraxTWd/p6BAfZ6aZ8ZYDXeSMQd83m1hAxBydn+LA5+WLWyinevcCwvAZ2P72kPAKJyEaeCzt4UtQEmfciYCfCa2cAUoEd1Oai53tnABOJpgmRmubeGbQNFRgM/WtJkBjkKIAQL0HGEfOBjkFgRYOsJvwOGW1IDPk+mw3jbHu2Nvvni0BjNaktdIRnzHDtgHzZAKcOm0XC5mlldEgnw06QyoYQ6JFGs677QqS2LAo+8yITkUI2Hg8GKymICbME/YmbSZwjlNiG15s2/Cm8lmRdsyIyjDQ+9+8Kvg3yHCFjUoCtKTqEJ8hQojsS0R4Su4+cI4eqaI8Jl69OoSQqQD1klVWmgBhSox/u8KDUIUaeGW2gKIKi0c05uUJitcj+htVI9ICqeMRk/SksId4ypCCpLCB9ZlqRyXFLKucyQnJbQ6lAuncyWWEXbZV2KS9SxsL78il3aih5jCe5dq9b338jDCnxVEExFay9fJ83iEP3wcUqjQWs67h8YQUFLo43HtCPuz7v4JBIgW0eftsdVaTLu7EQiTD/gB7n9EEPwQw/+YJfhBkPyoKvBhmv9xX/ADSfmRacBD3eDHzvKDcf+j+8//uWBjVGt///6ocX9//AC2nLe96zxw0QAAAABJRU5ErkJggg\x3d\x3d\x22) no-repeat;background-size:100%;width:",[0,80],";height:",[0,80],";box-shadow:0 ",[0,4]," ",[0,16]," rgba(200,201,204,.5);border-radius:50%}\n.",[1],"component-display__loading-icon--before{background:url(\x22data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAMAAACahl6sAAAAnFBMVEX/qqruAADvAAD/GhrvAADvAADwAADvAADyBwfuAADuAADvAADvAADvAAD/JibvAADvAADvAADvAADwAADwAgLvBAT0Bgb1Cgr0Dg7/FhbvAADzBgbuAADvAADvAADvAADvAADvAADvAgLwAwPxAwPwAwP1CAjvAwPxBQX/EhLvAADvAADwAwPxAwP3CQnzDAz/VVXvAADvAgLuAACAwTkdAAAAM3RSTlMDw9IJ/PqEjCb38+qunAbB7t26lmhBLBkRC4ko5eHMtKWPfGJZTR9eNA2ek1NHHhUDyXBoC+/ZAAAC+ElEQVR42tzbaXLiMBAF4CfjJV7AGGMwhLAm7AzM9P3vNiRFWbYDhD+p4um7gcpWd6tbwi+L/SAcJePOdDdfHF5aoKWkzH7rzBbrBggp+c62mosXkFFyQxh1/4CIkjssLzuBhJL73txXUFDyo7/dI56fkgc40f7pI5mSx7SHfTy17ixtTqPYGjnyA39HEsX6WXc2SWy5zWkSZZdGbz/v+HKDPe2BSSNzlSPXRVxLATaH4ViucbwN2Ly6b3LF6B10Ttk2kO86RLu+MHif2FLnuwMQWqa+1CUfYNT3AqlLn75suerotqXGIimM6/J5KFUBYfj6svEcqWpy/l5ALzbk9wJWoVQEK5DKU1sqXLBaj6WiSdvXa3lSEbFueeCjLWVxDlZLJWXWk5/oH/+9EsZ6+OrvFa5Ba2lVVkL8TXIlJQnvPsFgIiUWb+xCayslMW8+AYZSEtHm+LN/UtIEsZUZFWT9m9BW9fV9EtCetD5tRbOYQ1drYsqGHyjRWHsrX3JLCgFx1QUs24ZsE3yIloLZUDTODvdFS0khoZw66G1iSKlS3iY+deSCJ4UOmLXGhqRFrG09++WbYpelUvDALNdTB4ftjsTN82IEarEUuD9JT88Zp6Cmk4nNnRU3oRmHRWCuAxfJ7cEbcl087kDN1bUjcYf+7Khv4AxBTQeuNvXxHX19v2sPaqkpdcrSLiIwwwuBO3QPtQtq7/rVBqgNdASmnjMAW0M6Q8j06yaad1pXnfRt9AzUXEO6EHjVUwZw08067lMJhqbkxIMp9dbAkYsQ3HSHi7ubUgrAC1DLTGkLNXxTMklHLmzq2Wi5U0d8l/bT3pTd3isWMgO1hm3GjBdIisMVuE2KsMV8j/ZsZkqR0i0WcgC1zJT42y8WMgc3x5DRFUaGTKphmZIRY7kYg1skF8n/9uzYBmAQiqGgUyZSlCYlBTuw/240iB0+upvC8kttfSwttb2nHCm7JT6pbY+tO7X91/IFAAAAAAAAAAAAAAAAAAAAAAAAkgm4GR+RayV+hQAAAABJRU5ErkJggg\x3d\x3d\x22) no-repeat;background-size:100%;width:",[0,84],";height:",[0,84],";position:absolute;left:",[0,-2],";top:",[0,-2],";z-index:0;animation:rotate 1s linear infinite}\n.",[1],"van-icon-info-o{position:absolute}\n.",[1],"component-display__loading\x3ewx-text{position:absolute;left:50%;top:50%;transform:translate(-50%,",[0,40],");color:#999;font-size:",[0,24],"}\n.",[1],"component-display__ready{position:relative;height:100%;overflow:hidden}\n.",[1],"component-display__refresh{position:absolute;z-index:10;background:url(\x22data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACYAAAAoCAMAAACl6XjsAAAAZlBMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+Vn2moAAAAIXRSTlMACfXuEQXmc0ca2pPp1cutmIMmjolpQDYrt32ln1E0ZCFfBh5hAAABM0lEQVQ4y6WUa3eDIAyGA0QFra3zVu1t8///yZmso3iUZce+X+CEBwi5ALul6sGpP4mkL0o9zdLl7R5DsTVTIN24rbsyD3mwowWaecod/WKe69/5iEvskbL5UFnkTfamfwx9iD3YaLLAbewM2+oX5visE8JCbiRr7jHFfn3ASheyeyx7UmsVAYaGbtyO9/jCWvIUV8gUiHbQYRlIWE/hURLGblYgYuU8WBBFCVAipSjbIKqmhOzApEvff4IckPO1GyAaXla4bOcxTaI9mfJlPvURdfRCdr3xhbSWosMaEMoSTnQYglDkfkVumSM/L96AeOVG/QpiqLnFsyRw/pP36n4Ra7ZNaWUVM7Y9sMGcgbX+akxZMsJ+1f/5uC5bycFmAZrWxRJoi+fflhd3obhwGBD26RvNAzMZ4SEYUAAAAABJRU5ErkJggg\x3d\x3d\x22) no-repeat;background-size:100%;right:",[0,20],";top:",[0,20],";width:",[0,40],";height:",[0,40],"}\n.",[1],"component-display__bg{display:block;width:100%;height:100%}\n@keyframes rotate{0%{transform:rotate(0deg)}\nto{transform:rotate(1turn)}\n}",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/display/index.wxss:1:3568)",{path:"./packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/display/index.wxss"});
}