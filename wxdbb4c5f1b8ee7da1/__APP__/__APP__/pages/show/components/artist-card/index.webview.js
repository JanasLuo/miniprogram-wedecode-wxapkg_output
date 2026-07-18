$gwx_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_68 || [];
function gz$gwx_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onItemClick'])
Z([3,'artist-card'])
Z([[7],[3,'content']])
Z([3,'left'])
Z([3,'head-img'])
Z([[7],[3,'headUrl']])
Z([3,'name-wrapper'])
Z([3,'name'])
Z([a,[[2,'?:'],[[7],[3,'isBrand']],[[6],[[7],[3,'content']],[3,'brandName']],[[6],[[7],[3,'content']],[3,'celebrityName']]]])
Z([3,'des'])
Z([3,'tag'])
Z([a,[[2,'?:'],[[7],[3,'isBrand']],[1,'品牌'],[1,'艺人']]])
Z([[2,'&&'],[[7],[3,'isBrand']],[[6],[[7],[3,'content']],[3,'onSaleProjectCount']]])
Z([3,'tip'])
Z([a,[[6],[[7],[3,'content']],[3,'onSaleProjectCount']],[3,' 场在售演出']])
Z([3,'right'])
Z([3,'no-shadow'])
Z([3,'去主页'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_68=true;
var x=['./pages/show/components/artist-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_68_1()
var oHVC=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var lIVC=_v()
_(oHVC,lIVC)
if(_oz(z,2,e,s,gg)){lIVC.wxVkey=1
var aJVC=_n('view')
_rz(z,aJVC,'class',3,e,s,gg)
var tKVC=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(aJVC,tKVC)
var eLVC=_n('view')
_rz(z,eLVC,'class',6,e,s,gg)
var bMVC=_n('view')
_rz(z,bMVC,'class',7,e,s,gg)
var oNVC=_oz(z,8,e,s,gg)
_(bMVC,oNVC)
_(eLVC,bMVC)
var xOVC=_n('view')
_rz(z,xOVC,'class',9,e,s,gg)
var fQVC=_n('view')
_rz(z,fQVC,'class',10,e,s,gg)
var cRVC=_oz(z,11,e,s,gg)
_(fQVC,cRVC)
_(xOVC,fQVC)
var oPVC=_v()
_(xOVC,oPVC)
if(_oz(z,12,e,s,gg)){oPVC.wxVkey=1
var hSVC=_n('view')
_rz(z,hSVC,'class',13,e,s,gg)
var oTVC=_oz(z,14,e,s,gg)
_(hSVC,oTVC)
_(oPVC,hSVC)
}
oPVC.wxXCkey=1
_(eLVC,xOVC)
_(aJVC,eLVC)
_(lIVC,aJVC)
}
var cUVC=_n('view')
_rz(z,cUVC,'class',15,e,s,gg)
var oVVC=_n('myshow-button')
_rz(z,oVVC,'customButton',16,e,s,gg)
var lWVC=_oz(z,17,e,s,gg)
_(oVVC,lWVC)
_(cUVC,oVVC)
_(oHVC,cUVC)
lIVC.wxXCkey=1
_(r,oHVC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/artist-card/index.wxml'] = [$gwx_XC_68, './pages/show/components/artist-card/index.wxml'];else __wxAppCode__['pages/show/components/artist-card/index.wxml'] = $gwx_XC_68( './pages/show/components/artist-card/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/components/artist-card/index.wxss'] = setCssToHead([".",[1],"artist-card{-webkit-align-items:center;align-items:center;background:#fff;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,168],";-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,26]," ",[0,30],"}\n.",[1],"artist-card .",[1],"no-shadow{box-shadow:none;padding:0 ",[0,12],"!important}\n.",[1],"artist-card .",[1],"left{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"artist-card .",[1],"name-wrapper{color:#333;-webkit-flex:auto;flex:auto;padding-left:",[0,32],";text-align:left}\n.",[1],"artist-card .",[1],"name-wrapper .",[1],"name{-webkit-box-orient:vertical;-webkit-line-clamp:1;color:#333;display:-webkit-box;font-size:",[0,32],";font-weight:700;margin-bottom:",[0,10],";overflow:hidden;text-overflow:ellipsis}\n.",[1],"artist-card .",[1],"name-wrapper .",[1],"des,.",[1],"artist-card .",[1],"name-wrapper .",[1],"des .",[1],"tag{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"artist-card .",[1],"name-wrapper .",[1],"des .",[1],"tag{background:#fff5df;border-radius:",[0,4],";color:#b5853a;font-size:",[0,22],";height:",[0,36],";-webkit-justify-content:center;justify-content:center;width:",[0,56],"}\n.",[1],"artist-card .",[1],"name-wrapper .",[1],"des .",[1],"tip{color:#888;font-size:",[0,24],";margin-left:",[0,12],"}\n.",[1],"artist-card .",[1],"head-img{border:1px solid rgba(0,0,0,.1);border-radius:50%;height:",[0,116],";width:",[0,116],"}\n.",[1],"artist-card .",[1],"head-img,.",[1],"artist-card .",[1],"right{-webkit-flex-shrink:0;flex-shrink:0}\n",],undefined,{path:"./pages/show/components/artist-card/index.wxss"});
}