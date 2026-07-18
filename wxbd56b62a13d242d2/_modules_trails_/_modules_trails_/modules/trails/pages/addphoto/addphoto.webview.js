$gwx17_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_13 || [];
function gz$gwx17_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'addphotomap'])
Z([[7],[3,'markers']])
Z([[7],[3,'polyline']])
Z([3,'width: 100%;flex:2'])
Z([[7],[3,'subkey']])
Z([3,'onReportPageTouch'])
Z([3,'sliderTab'])
Z([3,'opt-info'])
Z([3,'拖动滑块选择上传位置'])
Z([3,'#1569f3'])
Z([3,'sliderChange'])
Z([3,'picSlider'])
Z([3,'cancel'])
Z([3,'success_no_circle'])
Z([[7],[3,'sliderValue']])
Z([3,'startend'])
Z([3,'help'])
Z([3,'起'])
Z(z[16])
Z([3,'终'])
Z([3,'display:flex;'])
Z([3,'confirmAddPhoto'])
Z([3,'confirm'])
Z([3,'margin:auto;'])
Z([3,'确认添加'])
Z([3,'picture-crop-canvas'])
Z([3,'position: absolute; left: -1000px; width: 100px; height: 100px;'])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_13=true;
var x=['./modules/trails/pages/addphoto/addphoto.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_13_1()
var cRJ=_mz(z,'map',['id',0,'markers',1,'polyline',1,'style',2,'subkey',3],[],e,s,gg)
_(r,cRJ)
var hSJ=_mz(z,'view',['bind:touchstart',5,'class',1],[],e,s,gg)
var oTJ=_n('view')
_rz(z,oTJ,'class',7,e,s,gg)
var cUJ=_n('text')
var oVJ=_oz(z,8,e,s,gg)
_(cUJ,oVJ)
_(oTJ,cUJ)
_(hSJ,oTJ)
var lWJ=_mz(z,'slider',['activeColor',9,'bindchange',1,'class',2,'leftIcon',3,'rightIcon',4,'value',5],[],e,s,gg)
_(hSJ,lWJ)
var aXJ=_n('view')
_rz(z,aXJ,'class',15,e,s,gg)
var tYJ=_n('text')
_rz(z,tYJ,'class',16,e,s,gg)
var eZJ=_oz(z,17,e,s,gg)
_(tYJ,eZJ)
_(aXJ,tYJ)
var b1J=_n('text')
_rz(z,b1J,'class',18,e,s,gg)
var o2J=_oz(z,19,e,s,gg)
_(b1J,o2J)
_(aXJ,b1J)
_(hSJ,aXJ)
_(r,hSJ)
var x3J=_n('view')
_rz(z,x3J,'style',20,e,s,gg)
var o4J=_mz(z,'view',['bindtap',21,'class',1],[],e,s,gg)
var f5J=_n('text')
_rz(z,f5J,'style',23,e,s,gg)
var c6J=_oz(z,24,e,s,gg)
_(f5J,c6J)
_(o4J,f5J)
_(x3J,o4J)
_(r,x3J)
var h7J=_mz(z,'canvas',['canvasId',25,'style',1],[],e,s,gg)
_(r,h7J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/addphoto/addphoto.wxml'] = [$gwx17_XC_13, './modules/trails/pages/addphoto/addphoto.wxml'];else __wxAppCode__['modules/trails/pages/addphoto/addphoto.wxml'] = $gwx17_XC_13( './modules/trails/pages/addphoto/addphoto.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/trails/pages/addphoto/addphoto.wxss'] = setCssToHead(["body{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;padding-bottom:0}\n.",[1],"map{-webkit-flex:45;flex:45;margin-top:",[0,32],";width:",[0,750],"}\n.",[1],"address{color:#494968;display:block;font-size:17px}\n.",[1],"address,wx-text.",[1],"help{font-family:PingFangSC-Regular}\nwx-text.",[1],"help{color:#a3a3af;font-size:13px}\n.",[1],"sliderTab{background-color:#fff;padding:",[0,40]," ",[0,84],"}\n.",[1],"picSlider{margin:",[0,34]," 0 0}\n.",[1],"startend{-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,20],"}\n.",[1],"confirm,.",[1],"startend{display:-webkit-flex;display:flex}\n.",[1],"confirm{background-color:#fff;border-top:var(--borderStyle);color:#353535;font-size:",[0,32],";height:",[0,92],";margin:auto;width:100vw}\n.",[1],"opt-info{text-align:center}\n.",[1],"opt-info wx-text{color:#888;font-size:",[0,28],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/trails/pages/addphoto/addphoto.wxss:1:716)",{path:"./modules/trails/pages/addphoto/addphoto.wxss"});
}