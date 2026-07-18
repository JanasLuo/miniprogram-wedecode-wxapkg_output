$gwx6_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_16 || [];
function gz$gwx6_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'抢福利'])
Z([3,'lists'])
Z([[7],[3,'items']])
Z([3,''])
Z([3,'getAgain'])
Z([[7],[3,'item']])
Z([3,'list-empty'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'networkAwait']]],[[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]]])
Z([3,'list-empty__icon'])
Z([3,'widthFix'])
Z([3,'http://www2.autoimg.cn/newsdfs/g1/M04/A6/A3/autohomecar__ChcCQ11UtuCAfnyQAAAvT-7nOSI685.png'])
Z([3,'list-empty__text'])
Z([3,'暂无内容'])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_16=true;
var x=['./package2/pages/grabWelfare/index.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_16_1()
var oNP=e_[x[0]].i
var cOP=_mz(z,'navigationBar',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,cOP)
var oPP=_n('view')
_rz(z,oPP,'class',3,e,s,gg)
var lQP=_v()
_(oPP,lQP)
var aRP=function(eTP,tSP,bUP,gg){
var xWP=_mz(z,'welfareCard',['bind:myevent',6,'cardObj',1],[],eTP,tSP,gg)
_(bUP,xWP)
return bUP
}
lQP.wxXCkey=4
_2z(z,4,aRP,e,s,gg,lQP,'item','index','')
_(r,oPP)
var oXP=_mz(z,'view',['class',8,'hidden',1],[],e,s,gg)
var fYP=_mz(z,'image',['class',10,'mode',1,'src',2],[],e,s,gg)
_(oXP,fYP)
var cZP=_n('view')
_rz(z,cZP,'class',13,e,s,gg)
var h1P=_oz(z,14,e,s,gg)
_(cZP,h1P)
_(oXP,cZP)
_(r,oXP)
_ai(oNP,x[1],e_,x[0],9,2)
var o2P=_v()
_(r,o2P)
var c3P=_oz(z,16,e,s,gg)
var o4P=_gd(x[0],c3P,e_,d_)
if(o4P){
var l5P=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
o2P.wxXCkey=3
o4P(l5P,l5P,o2P,gg)
gg.f=cur_globalf
}
else _w(c3P,x[0],10,14)
var a6P=_n('app-privacy-setting')
_rz(z,a6P,'id',17,e,s,gg)
_(r,a6P)
oNP.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/grabWelfare/index.wxml'] = [$gwx6_XC_16, './package2/pages/grabWelfare/index.wxml'];else __wxAppCode__['package2/pages/grabWelfare/index.wxml'] = $gwx6_XC_16( './package2/pages/grabWelfare/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['package2/pages/grabWelfare/index.wxss'] = setCssToHead(["body{background-color:#fff}\n.",[1],"grablocation{-webkit-align-items:center;align-items:center;border-bottom:",[0,1]," solid #e6ebf5;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,80],";-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,30],"}\n.",[1],"grablocation__name{color:#111e36;font-size:",[0,32],"}\n.",[1],"grablocation__select{color:#c5cad4;font-size:",[0,28],"}\n.",[1],"grablocation__icon{vertical-align:top}\n.",[1],"grablocation__icon--40{height:",[0,40],";position:relative;top:",[0,-4],";width:",[0,40],"}\n.",[1],"grablocation__icon--24{height:",[0,24],";position:relative;top:",[0,3],";width:",[0,24],"}\n.",[1],"lists{box-sizing:border-box;padding:0 ",[0,30],"}\n.",[1],"list-empty{padding-top:",[0,150],";position:relative;text-align:center;width:100%}\n.",[1],"list-empty__icon{display:inline-block;width:",[0,360],"}\n.",[1],"list-empty__text{color:#111e36;font-size:",[0,32],";margin-top:",[0,40],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./package2/pages/grabWelfare/index.wxss:1:1)",{path:"./package2/pages/grabWelfare/index.wxss"});
}