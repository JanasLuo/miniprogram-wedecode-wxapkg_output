$gwx46_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_22 || [];
function gz$gwx46_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'img-box-class img-class-container '],[[2,'?:'],[[2,'||'],[[7],[3,'isLoad']],[[2,'&&'],[[7],[3,'isErr']],[[7],[3,'hasErrorSlot']]]],[1,''],[[2,'?:'],[[7],[3,'showDefaultImg']],[1,'img-default'],[1,'']]]])
Z([[2,'+'],[[7],[3,'imgBoxStyle']],[[2,'?:'],[[2,'&&'],[[2,'||'],[[7],[3,'isLoad']],[[2,'&&'],[[7],[3,'isErr']],[[7],[3,'hasErrorSlot']]]],[[2,'!'],[[7],[3,'showDefaultImg']]]],[1,''],[[7],[3,'imgDefaultStyle']]]])
Z([[2,'&&'],[[7],[3,'hasErrorSlot']],[[7],[3,'isErr']]])
Z([3,'error'])
Z([[7],[3,'_src']])
Z([3,'imgError'])
Z([3,'imgLoad'])
Z([3,'onImgLongpress'])
Z([a,[3,'img-class '],[[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'widthFix']],[1,'fix-width-mt'],[1,'img-class-content']],[3,' '],[[2,'?:'],[[7],[3,'isLoad']],[1,'is-load'],[1,'']]])
Z([[7],[3,'lazyLoad']])
Z([[7],[3,'mode']])
Z([[7],[3,'showMenuByLongpress']])
Z(z[4])
Z([[7],[3,'imgStyle']])
Z([[2,'&&'],[[7],[3,'isWebp']],[[7],[3,'_isWebpSupported']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showShot']],[[7],[3,'shotUrl']]],[[2,'>'],[[6],[[7],[3,'shotUrl']],[3,'length']],[1,0]]])
Z([3,'img-class img-class-shot'])
Z(z[9])
Z(z[10])
Z(z[11])
Z([[7],[3,'shotUrl']])
Z(z[13])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_22=true;
var x=['./pepper/components/mpImg/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_22_1()
var oJW=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var fKW=_v()
_(oJW,fKW)
if(_oz(z,2,e,s,gg)){fKW.wxVkey=1
var cLW=_n('slot')
_rz(z,cLW,'name',3,e,s,gg)
_(fKW,cLW)
}
else{fKW.wxVkey=2
var hMW=_v()
_(fKW,hMW)
if(_oz(z,4,e,s,gg)){hMW.wxVkey=1
var cOW=_mz(z,'image',['binderror',5,'bindload',1,'bindlongpress',2,'class',3,'lazyLoad',4,'mode',5,'showMenuByLongpress',6,'src',7,'style',8,'webp',9],[],e,s,gg)
_(hMW,cOW)
}
var oNW=_v()
_(fKW,oNW)
if(_oz(z,15,e,s,gg)){oNW.wxVkey=1
var oPW=_mz(z,'image',['class',16,'lazyLoad',1,'mode',2,'showMenuByLongpress',3,'src',4,'style',5,'webp',6],[],e,s,gg)
_(oNW,oPW)
}
hMW.wxXCkey=1
hMW.wxXCkey=3
oNW.wxXCkey=1
oNW.wxXCkey=3
}
fKW.wxXCkey=1
fKW.wxXCkey=3
_(r,oJW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/mpImg/index.wxml'] = [$gwx46_XC_22, './pepper/components/mpImg/index.wxml'];else __wxAppCode__['pepper/components/mpImg/index.wxml'] = $gwx46_XC_22( './pepper/components/mpImg/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pepper/components/mpImg/index.wxss'] = setCssToHead([[2,"./pepper/common/commonWxss.wxss"],".",[1],"img-class-container{height:100%;position:relative;width:100%}\n.",[1],"img-class-content,.",[1],"img-class-shot{border-radius:",[0,8],";height:100%;width:100%}\n.",[1],"fix-width-mt,.",[1],"img-class-content{opacity:0;transition:opacity .2s}\n.",[1],"fix-width-mt{border-radius:",[0,8],";height:100%}\n.",[1],"img-class-shot{left:0;position:absolute;top:0}\n.",[1],"is-load{opacity:1}\n",],undefined,{path:"./pepper/components/mpImg/index.wxss"});
}