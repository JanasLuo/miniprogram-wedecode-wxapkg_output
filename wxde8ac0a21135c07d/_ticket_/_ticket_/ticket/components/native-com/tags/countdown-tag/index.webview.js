$gwx78_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_48 || [];
function gz$gwx78_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'countdownTag']],[3,'tagType']],[1,4]],[[6],[[7],[3,'countdownTag']],[3,'title']]])
Z([3,'countdown-tag'])
Z([a,[3,'color:'],[[6],[[7],[3,'countdownTag']],[3,'color']],[3,';background-color:'],[[6],[[7],[3,'countdownTag']],[3,'startColor']],[3,';']])
Z([[6],[[7],[3,'countdownTag']],[3,'title']])
Z([a,[[6],[[7],[3,'countdownTag']],[3,'title']]])
Z([[7],[3,'remainTime']])
Z([a,[3,' · '],[[7],[3,'remainTime']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'countdownTag']],[3,'tagType']],[1,24]],[[6],[[7],[3,'countdownTag']],[3,'prePicUrl']]])
Z([a,[3,'countdown-tag '],[[2,'?:'],[[7],[3,'remainTime']],[1,'tag-container'],[1,'']]])
Z([a,[3,'border-color:'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'tagItem']],[3,'borderColor']],[[6],[[7],[3,'tagItem']],[3,'endColor']]],[1,'#FF3633']],[3,';color:'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'tagItem']],[3,'borderColor']],[[6],[[7],[3,'tagItem']],[3,'endColor']]],[1,'#FF3633']],z[2][5]])
Z([[6],[[7],[3,'countdownTag']],[3,'prePicUrl']])
Z([3,'countdown-pic'])
Z([3,'heightFix'])
Z(z[10])
Z(z[5])
Z([3,'spike-countdown'])
Z([a,[3,'距结束 '],z[6][2]])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_48=true;
var x=['./ticket/components/native-com/tags/countdown-tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_48_1()
var oDZ=_v()
_(r,oDZ)
if(_oz(z,0,e,s,gg)){oDZ.wxVkey=1
var oFZ=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var lGZ=_v()
_(oFZ,lGZ)
if(_oz(z,3,e,s,gg)){lGZ.wxVkey=1
var tIZ=_n('text')
var eJZ=_oz(z,4,e,s,gg)
_(tIZ,eJZ)
_(lGZ,tIZ)
}
var aHZ=_v()
_(oFZ,aHZ)
if(_oz(z,5,e,s,gg)){aHZ.wxVkey=1
var bKZ=_n('view')
var oLZ=_oz(z,6,e,s,gg)
_(bKZ,oLZ)
_(aHZ,bKZ)
}
lGZ.wxXCkey=1
aHZ.wxXCkey=1
_(oDZ,oFZ)
}
var cEZ=_v()
_(r,cEZ)
if(_oz(z,7,e,s,gg)){cEZ.wxVkey=1
var xMZ=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var oNZ=_v()
_(xMZ,oNZ)
if(_oz(z,10,e,s,gg)){oNZ.wxVkey=1
var cPZ=_mz(z,'image',['class',11,'mode',1,'src',2],[],e,s,gg)
_(oNZ,cPZ)
}
var fOZ=_v()
_(xMZ,fOZ)
if(_oz(z,14,e,s,gg)){fOZ.wxVkey=1
var hQZ=_n('view')
_rz(z,hQZ,'class',15,e,s,gg)
var oRZ=_oz(z,16,e,s,gg)
_(hQZ,oRZ)
_(fOZ,hQZ)
}
oNZ.wxXCkey=1
oNZ.wxXCkey=3
fOZ.wxXCkey=1
_(cEZ,xMZ)
}
oDZ.wxXCkey=1
cEZ.wxXCkey=1
cEZ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/native-com/tags/countdown-tag/index.wxml'] = [$gwx78_XC_48, './ticket/components/native-com/tags/countdown-tag/index.wxml'];else __wxAppCode__['ticket/components/native-com/tags/countdown-tag/index.wxml'] = $gwx78_XC_48( './ticket/components/native-com/tags/countdown-tag/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['ticket/components/native-com/tags/countdown-tag/index.wxss'] = setCssToHead([".",[1],"countdown-tag{align-items:center;border-color:",[0,1]," solid #ff4b10;border-radius:",[0,4],";display:flex;font-size:",[0,20],";height:",[0,28],";padding:0 ",[0,6],"}\n.",[1],"tag-container{background-clip:padding-box;background-image:url(\x22https://p1.meituan.net/travelcube/861380004d71b2239765b2ed3d180567492.png\x22);background-repeat:no-repeat;background-size:contain;border-radius:",[0,6],";border-style:solid;border-width:",[0,1],";padding-top:0}\n.",[1],"countdown-pic{border-radius:",[0,4],";height:",[0,28],"}\n.",[1],"spike-countdown{height:",[0,28],";line-height:",[0,28],";margin-left:",[0,14],";width:",[0,160],"}\n",],undefined,{path:"./ticket/components/native-com/tags/countdown-tag/index.wxss"});
}