$gwx72_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_33 || [];
function gz$gwx72_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'location-box-container'])
Z([3,'location-box-header'])
Z([3,'title'])
Z([3,'当前定位'])
Z([3,'onRefresh'])
Z([3,'refresh'])
Z([a,[3,'refresh-icon '],[[2,'?:'],[[7],[3,'clickLoading']],[1,'active'],[1,'']]])
Z([3,'https://p0.meituan.net/travelcube/5340d0ac7e4d2d78b196454e48fb4454757.png'])
Z([3,'refresh-text'])
Z([3,'刷新'])
Z([3,'onSelect'])
Z([3,'location-box-content'])
Z([[9],[[8],'cityName',[[2,'||'],[[2,'&&'],[[7],[3,'currentCity']],[[6],[[7],[3,'currentCity']],[3,'name']]],[1,'']]],[[8],'cityCode',[[2,'||'],[[2,'&&'],[[7],[3,'currentCity']],[[6],[[7],[3,'currentCity']],[3,'code']]],[1,'']]]])
Z([[7],[3,'isFail']])
Z([3,'1'])
Z([3,'content-icon'])
Z([3,'https://p0.meituan.net/travelcube/759ad719d3e1bc9b5488cc09a540c438949.png'])
Z([[7],[3,'isLoading']])
Z([3,'content-text'])
Z([3,'定位中'])
Z([3,'dot-ani'])
Z(z[13])
Z(z[18])
Z([3,'定位失败'])
Z(z[18])
Z([a,[[2,'||'],[[2,'&&'],[[7],[3,'currentCity']],[[6],[[7],[3,'currentCity']],[3,'name']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_33=true;
var x=['./bus-miniprogram/pages/city/components/location-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_33_1()
var cJCB=_n('view')
_rz(z,cJCB,'class',0,e,s,gg)
var hKCB=_n('view')
_rz(z,hKCB,'class',1,e,s,gg)
var oLCB=_n('view')
_rz(z,oLCB,'class',2,e,s,gg)
var cMCB=_oz(z,3,e,s,gg)
_(oLCB,cMCB)
_(hKCB,oLCB)
var oNCB=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var lOCB=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(oNCB,lOCB)
var aPCB=_n('text')
_rz(z,aPCB,'class',8,e,s,gg)
var tQCB=_oz(z,9,e,s,gg)
_(aPCB,tQCB)
_(oNCB,aPCB)
_(hKCB,oNCB)
_(cJCB,hKCB)
var eRCB=_mz(z,'view',['catchtap',10,'class',1,'data-city',2,'data-fail',3,'data-type',4],[],e,s,gg)
var oTCB=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(eRCB,oTCB)
var bSCB=_v()
_(eRCB,bSCB)
if(_oz(z,17,e,s,gg)){bSCB.wxVkey=1
var xUCB=_n('text')
_rz(z,xUCB,'class',18,e,s,gg)
var oVCB=_oz(z,19,e,s,gg)
_(xUCB,oVCB)
var fWCB=_n('text')
_rz(z,fWCB,'class',20,e,s,gg)
_(xUCB,fWCB)
_(bSCB,xUCB)
}
else if(_oz(z,21,e,s,gg)){bSCB.wxVkey=2
var cXCB=_n('text')
_rz(z,cXCB,'class',22,e,s,gg)
var hYCB=_oz(z,23,e,s,gg)
_(cXCB,hYCB)
_(bSCB,cXCB)
}
else{bSCB.wxVkey=3
var oZCB=_n('text')
_rz(z,oZCB,'class',24,e,s,gg)
var c1CB=_oz(z,25,e,s,gg)
_(oZCB,c1CB)
_(bSCB,oZCB)
}
bSCB.wxXCkey=1
_(cJCB,eRCB)
_(r,cJCB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/city/components/location-box/index.wxml'] = [$gwx72_XC_33, './bus-miniprogram/pages/city/components/location-box/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/city/components/location-box/index.wxml'] = $gwx72_XC_33( './bus-miniprogram/pages/city/components/location-box/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['bus-miniprogram/pages/city/components/location-box/index.wxss'] = setCssToHead([".",[1],"location-box-container{background:#fff;border-radius:",[0,26],";margin:0 ",[0,40]," ",[0,18]," ",[0,18],";padding:",[0,30],"}\n.",[1],"location-box-header{display:flex;justify-content:space-between}\n.",[1],"title{color:rgba(0,0,0,.84);font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;letter-spacing:0;line-height:",[0,42],";text-align:left}\n.",[1],"refresh{align-items:center;display:flex}\n.",[1],"refresh-icon{height:",[0,24],";width:",[0,24],"}\n.",[1],"active{animation:rotatefresh .4s 1}\n@keyframes rotatefresh{from{transform:rotate(0deg)}\nto{transform:rotate(1turn);transition-duration:.4s;transition:.4s}\n}.",[1],"refresh-text{color:rgba(0,0,0,.42);font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;line-height:",[0,37],";margin-left:",[0,12],"}\n.",[1],"location-box-content{background:#f7f7f7;border-radius:",[0,12],";box-sizing:border-box;display:flex;font-size:0;height:",[0,78],";justify-content:center;margin-top:",[0,18],";min-width:",[0,198],";padding:",[0,24],";width:fit-content}\n.",[1],"content-icon{width:",[0,30],"}\n.",[1],"content-icon,.",[1],"content-text{height:",[0,30],";vertical-align:text-top}\n.",[1],"content-text{color:rgba(0,0,0,.84);font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;letter-spacing:0;line-height:",[0,30],";margin-left:",[0,12],";max-width:",[0,500],";overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"dot-ani{display:inline-block;height:",[0,24],";line-height:",[0,24],";margin-left:",[0,4],";overflow:hidden}\n.",[1],"dot-ani::after{animation:spin 2s steps(4) infinite;content:\x22\\A.\\A..\\A...\x22;display:inline-table;white-space:pre}\n@keyframes spin{to{-webkit-transform:translateY(",[0,-96],");transform:translateY(",[0,-96],")}\n}",],undefined,{path:"./bus-miniprogram/pages/city/components/location-box/index.wxss"});
}