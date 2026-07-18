var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/you/active/addTrafficActivity/homePage',{"navigationBarTitleText":"天天领现金","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationStyle":"custom","componentPlaceholder":{"taskList":"view","taskAssist":"view","waterfall":"waterfall-placeholder","captcha":"captcha-placeholder"},"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/you/activity/addTrafficActivity/homePage',{"navigationBarTitleText":"天天领现金","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","usingComponents":{"waterfall":"../../../../commonComponent/cwaterfall/cwaterfall","captcha":"../../../../commonComponent/captcha_min/captcha","captcha-placeholder":"../../../../cwx/component/captcha/captcha","waterfall-placeholder":"../../../../cwx/component/cwaterfall/cwaterfall","countdown":"../../activity/components/countdown/index","taskList":"/pages/market/directory/task/index","taskAssist":"/pages/market/directory/taskAssist/index","nav-bar":"/cwx/component/navbar/navbar","task-count-down":"/pages/market/directory/components/taskCountDown/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"navigationStyle":"custom","componentPlaceholder":{"taskList":"view","taskAssist":"view","waterfall":"waterfall-placeholder","captcha":"captcha-placeholder","task-count-down":"view"}});__wxCodeSpace__.addComponentStaticConfig('pages/you/activity/components/countdown/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/you/destination/destination',{"navigationBarTitleText":"携程攻略","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/you/destinationpage/components/destination/destination',{"usingComponents":{"ad-sdk":"/pages/market/advertiseNew/ad-sdk","cemoji-converter":"/cwx/component/cemojiConverter/cemojiConverter","cimage":"/cwx/component/cimage/cimage","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"component":true});__wxCodeSpace__.addComponentStaticConfig('pages/you/destinationpage/destinationpage',{"navigationBarTitleText":"携程攻略","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","usingComponents":{"Component-destination":"./components/destination/destination","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","cimage":"/cwx/component/cimage/cimage","CustomWrapper":"/taroBase/custom-wrapper","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/you/lvpai/detail/detail',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/you/lvpai/shareImage/shareImage',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","navigationBarTitleText":"分享图片"});__wxCodeSpace__.addComponentStaticConfig('pages/you/lvpai/webview/webview',{"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","enablePullDownRefresh":false,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/you/lvpaiHome/lvpaiHome',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/you/place/searchcity/searchcity',{"navigationBarTitleText":"城市搜索","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/you/place/upload/upload',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/you/place/webcast/home',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/you/user/index',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addTemplateDependencies("pages/you/destinationpage/common/desTemplate/destinationAsk",["pages/you/destinationpage/common/desTemplate/template/commonTitle"]);__wxCodeSpace__.addTemplateDependencies("pages/you/destinationpage/common/desTemplate/destinationRoute",["pages/you/destinationpage/common/desTemplate/template/commonTitle"]);__wxCodeSpace__.addTemplateDependencies("pages/you/destinationpage/common/desTemplate/localGuide",["pages/you/destinationpage/common/desTemplate/template/commonTitle"]);__wxCodeSpace__.addTemplateDependencies("pages/you/destinationpage/components/destination/destination",["pages/you/destinationpage/common/desTemplate/compassGuideV2Component","pages/you/destinationpage/common/desTemplate/destinationAsk","pages/you/destinationpage/common/desTemplate/destinationBanner","pages/you/destinationpage/common/desTemplate/destinationGowhere","pages/you/destinationpage/common/desTemplate/destinationHotel","pages/you/destinationpage/common/desTemplate/destinationRoute","pages/you/destinationpage/common/desTemplate/destinationSpecialFoods","pages/you/destinationpage/common/desTemplate/destinationSquare","pages/you/destinationpage/common/desTemplate/destinationStrategyBook","pages/you/destinationpage/common/desTemplate/destinationTheme","pages/you/destinationpage/common/desTemplate/destinationTrainTicket","pages/you/destinationpage/common/desTemplate/listCompilation","pages/you/destinationpage/common/desTemplate/localGuide","pages/you/destinationpage/common/desTemplate/playLiveEatListComponent","pages/you/destinationpage/common/desTemplate/template/commonTitle","pages/you/destinationpage/common/desTemplate/waterfall/waterfall"]);__wxCodeSpace__.addTemplateDependencies("pages/you/place/searchcity/searchcity",["pages/you/place/searchcity/template/searchAlphabetBar","pages/you/place/searchcity/template/searchCityList","pages/you/place/searchcity/template/searchHotList","pages/you/place/searchcity/template/searchInput","pages/you/place/searchcity/template/searchResult","pages/you/place/searchcity/template/searchTab"]);__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("__COMMON__",["pages/you/destinationpage/common/desTemplate/compassGuideV2Component","pages/you/destinationpage/common/desTemplate/destinationAsk","pages/you/destinationpage/common/desTemplate/destinationBanner","pages/you/destinationpage/common/desTemplate/destinationGowhere","pages/you/destinationpage/common/desTemplate/destinationHotel","pages/you/destinationpage/common/desTemplate/destinationRoute","pages/you/destinationpage/common/desTemplate/destinationSpecialFoods","pages/you/destinationpage/common/desTemplate/destinationSquare","pages/you/destinationpage/common/desTemplate/destinationStrategyBook","pages/you/destinationpage/common/desTemplate/destinationTheme","pages/you/destinationpage/common/desTemplate/destinationTrainTicket","pages/you/destinationpage/common/desTemplate/listCompilation","pages/you/destinationpage/common/desTemplate/localGuide","pages/you/destinationpage/common/desTemplate/playLiveEatListComponent","pages/you/destinationpage/common/desTemplate/template/commonTitle","pages/you/destinationpage/common/desTemplate/waterfall/waterfall","pages/you/place/searchcity/template/searchAlphabetBar","pages/you/place/searchcity/template/searchCityList","pages/you/place/searchcity/template/searchHotList","pages/you/place/searchcity/template/searchInput","pages/you/place/searchcity/template/searchResult","pages/you/place/searchcity/template/searchTab"]);__wxCodeSpace__.initializeCodeChunk("pages/you/chunk_0",["pages/you/active/addTrafficActivity/homePage"]);__wxCodeSpace__.initializeCodeChunk("pages/you/chunk_1",["pages/you/activity/addTrafficActivity/homePage","pages/you/activity/components/countdown/index"]);__wxCodeSpace__.initializeCodeChunk("pages/you/chunk_10",["pages/you/place/webcast/home"]);__wxCodeSpace__.initializeCodeChunk("pages/you/chunk_11",["pages/you/user/index"]);__wxCodeSpace__.initializeCodeChunk("pages/you/chunk_2",["pages/you/destination/destination"]);__wxCodeSpace__.initializeCodeChunk("pages/you/chunk_3",["pages/you/destinationpage/components/destination/destination","pages/you/destinationpage/destinationpage"]);__wxCodeSpace__.initializeCodeChunk("pages/you/chunk_4",["pages/you/lvpai/detail/detail"]);__wxCodeSpace__.initializeCodeChunk("pages/you/chunk_5",["pages/you/lvpai/shareImage/shareImage"]);__wxCodeSpace__.initializeCodeChunk("pages/you/chunk_6",["pages/you/lvpai/webview/webview"]);__wxCodeSpace__.initializeCodeChunk("pages/you/chunk_7",["pages/you/lvpaiHome/lvpaiHome"]);__wxCodeSpace__.initializeCodeChunk("pages/you/chunk_8",["pages/you/place/searchcity/searchcity"]);__wxCodeSpace__.initializeCodeChunk("pages/you/chunk_9",["pages/you/place/upload/upload"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx50 || [];
function gz$gwx50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_1)return __WXML_GLOBAL__.ops_cached.$gwx50_1
__WXML_GLOBAL__.ops_cached.$gwx50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'compassGuideModuleV2Component'])
Z([[7],[3,'compassGuideModuleV2']])
Z([3,'compass-guide-module-v2'])
Z([3,'guide'])
Z([3,'compass-guide-module-v2-tab'])
Z([3,'tab_image'])
Z([[2,'&&'],[[6],[[7],[3,'compassGuideModuleV2']],[3,'titleImage']],[[6],[[6],[[7],[3,'compassGuideModuleV2']],[3,'titleImage']],[3,'url']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'compassGuideModuleV2']],[3,'guideDetail']],[[6],[[6],[[7],[3,'compassGuideModuleV2']],[3,'guideDetail']],[3,'more']]],[[6],[[6],[[6],[[7],[3,'compassGuideModuleV2']],[3,'guideDetail']],[3,'more']],[3,'url']]])
Z([3,'tabGuideClickGo'])
Z([3,'compass-guide-module-v2-tab-more'])
Z([[6],[[6],[[6],[[7],[3,'compassGuideModuleV2']],[3,'guideDetail']],[3,'more']],[3,'url']])
Z(z[10])
Z([3,'compass-guide-module-v2-tab-image'])
Z([3,'https://dimg04.c-ctrip.com/images/0103l12000a06g0bh4EB7.png'])
Z([[6],[[6],[[7],[3,'compassGuideModuleV2']],[3,'guideDetail']],[3,'guideListBig']])
Z([[6],[[7],[3,'compassGuideModuleV2']],[3,'guideDetail']])
Z(z[8])
Z([3,'compass-guide-module-v2-guide-detail-image'])
Z([[6],[[7],[3,'item']],[3,'jumpUrl']])
Z(z[18])
Z([a,[3,'background-image:url(\x27'],[[6],[[7],[3,'item']],[3,'imageUrl']],[3,'\x27)']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'tag']],[[6],[[6],[[7],[3,'item']],[3,'tag']],[3,'url']]])
Z([3,'compass-guide-module-v2-guide-detail-image-tag'])
Z([[6],[[6],[[7],[3,'item']],[3,'tag']],[3,'url']])
Z([a,[3,'width : '],[[2,'/'],[[6],[[6],[[7],[3,'item']],[3,'tag']],[3,'width']],[1,1.5]],[3,'rpx;height:'],[[2,'/'],[[6],[[6],[[7],[3,'item']],[3,'tag']],[3,'height']],[1,1.5]],[3,'rpx']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'compassGuideModuleV2']],[3,'guideDetail']],[[6],[[6],[[7],[3,'compassGuideModuleV2']],[3,'guideDetail']],[3,'guideListSmall']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'compassGuideModuleV2']],[3,'guideDetail']],[3,'guideListSmall']],[3,'length']],[1,0]]])
Z([[6],[[6],[[7],[3,'compassGuideModuleV2']],[3,'guideDetail']],[3,'guideListSmall']])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx50_1);return __WXML_GLOBAL__.ops_cached.$gwx50_1
}
function gz$gwx50_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_2)return __WXML_GLOBAL__.ops_cached.$gwx50_2
__WXML_GLOBAL__.ops_cached.$gwx50_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'destinationAsk'])
Z([[2,'>'],[[6],[[7],[3,'askData']],[3,'totalCount']],[1,0]])
Z([3,'ask'])
Z(z[2])
Z([[8],'title',[1,'大家都在问']])
Z([3,'commonTitle'])
Z([[6],[[7],[3,'askData']],[3,'sightAskItemBOS']])
Z([[6],[[7],[3,'item']],[3,'itemId']])
Z([3,'toAskDetail'])
Z([3,'askBox'])
Z([[6],[[7],[3,'item']],[3,'jumpUrl']])
Z(z[7])
Z([[7],[3,'index']])
Z([3,'askItemTitleIcon'])
Z([3,'https://pages.c-ctrip.com/you/ttd/sightDetail/ic_ask.png'])
Z([3,'askAnswerWrap'])
Z([3,'askAnswerIcon'])
Z([3,'https://pages.c-ctrip.com/you/ttd/sightDetail/ic_answer.png'])
Z([3,'askAnswerUserInfo'])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'answer']],[3,'author']],[3,'portrait']])
Z([3,'avatar'])
Z(z[19])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'answer']],[3,'author']],[3,'name']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'answer']],[3,'author']],[3,'isExpert']])
Z([[6],[[6],[[7],[3,'item']],[3,'answer']],[3,'isAdopt']])
Z([3,'icon'])
Z([3,'https://pages.c-ctrip.com/you/ttd/sightDetail/ic_get.png'])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'answer']],[3,'author']],[3,'isBest']])
Z(z[25])
Z([3,'https://pages.c-ctrip.com/you/ttd/sightDetail/ic_best.png'])
Z([3,'askBottomIconWrap'])
Z([[6],[[6],[[7],[3,'item']],[3,'answer']],[3,'viewCount']])
Z([3,'askBottomIcon'])
Z([3,'https://pages.c-ctrip.com/you/ttd/sightDetail/ic_view.png'])
Z([[6],[[6],[[7],[3,'item']],[3,'answer']],[3,'commentCount']])
Z(z[32])
Z([3,'https://pages.c-ctrip.com/you/ttd/sightDetail/ic_review.png'])
Z([[2,'!'],[[2,'!'],[[6],[[6],[[7],[3,'askData']],[3,'moreInfo']],[3,'url']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx50_2);return __WXML_GLOBAL__.ops_cached.$gwx50_2
}
function gz$gwx50_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_3)return __WXML_GLOBAL__.ops_cached.$gwx50_3
__WXML_GLOBAL__.ops_cached.$gwx50_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'destinationBanner'])
Z([[7],[3,'bannerData']])
Z([3,'toSearch'])
Z([3,'banner-search'])
Z([3,'search-icon'])
Z([3,'https://pages.c-ctrip.com/you/destination/dest_ic_search@3x.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx50_3);return __WXML_GLOBAL__.ops_cached.$gwx50_3
}
function gz$gwx50_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_4)return __WXML_GLOBAL__.ops_cached.$gwx50_4
__WXML_GLOBAL__.ops_cached.$gwx50_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'destinationGowhere'])
Z([[6],[[7],[3,'gowhereData']],[3,'sightInfoList']])
Z(z[1])
Z([3,'*this'])
Z([3,'index'])
Z([3,'toPlaceDetail'])
Z([3,'destination-scroll-item'])
Z([[6],[[7],[3,'item']],[3,'sightSchema']])
Z([[6],[[7],[3,'item']],[3,'sightId']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[6],[[7],[3,'gowhereData']],[3,'title']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'index']],[1,0]],[[2,'=='],[[7],[3,'index']],[1,1]]],[[2,'=='],[[7],[3,'index']],[1,2]]],[[2,'=='],[[7],[3,'index']],[1,3]]],[[2,'=='],[[7],[3,'index']],[1,4]]])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_4);return __WXML_GLOBAL__.ops_cached.$gwx50_4
}
function gz$gwx50_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_5)return __WXML_GLOBAL__.ops_cached.$gwx50_5
__WXML_GLOBAL__.ops_cached.$gwx50_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'destinationHotel'])
Z([[6],[[7],[3,'hotelData']],[3,'hotelInfoList']])
Z([3,'hotel-list'])
Z(z[1])
Z([3,'*this'])
Z([3,'index'])
Z([3,'toHotelDetail'])
Z([3,'hotel-item'])
Z([[6],[[7],[3,'item']],[3,'hotelSchema']])
Z([[6],[[7],[3,'item']],[3,'hotelId']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[6],[[7],[3,'hotelData']],[3,'title']])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([3,'hotel-detail'])
Z([3,'hotel-score'])
Z([[6],[[7],[3,'item']],[3,'rating']])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'originalPrice']])
Z([[6],[[7],[3,'hotelData']],[3,'moreSchema']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_5);return __WXML_GLOBAL__.ops_cached.$gwx50_5
}
function gz$gwx50_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_6)return __WXML_GLOBAL__.ops_cached.$gwx50_6
__WXML_GLOBAL__.ops_cached.$gwx50_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'destinationRoute'])
Z([[6],[[7],[3,'routeData']],[3,'itemList']])
Z([3,'destination-section destination-route'])
Z([[6],[[7],[3,'routeData']],[3,'title']])
Z([3,'itinerary'])
Z(z[3])
Z([[9],[[9],[[9],[[8],'title',[[6],[[7],[3,'routeData']],[3,'title']]],[[8],'moreurl',[[6],[[6],[[7],[3,'routeData']],[3,'more']],[3,'url']]]],[[8],'moretext',[[6],[[6],[[7],[3,'routeData']],[3,'more']],[3,'text']]]],[[8],'moreicon',[[6],[[6],[[7],[3,'routeData']],[3,'more']],[3,'icon']]]])
Z([3,'commonTitle'])
Z(z[1])
Z([3,'_goToRouteDetail'])
Z([3,'route_item_box'])
Z([[6],[[7],[3,'item']],[3,'itemId']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'jumpUrl']])
Z([[2,'?:'],[[2,'=='],[[7],[3,'index']],[1,0]],[1,'margin-left:24rpx'],[1,'']])
Z([3,'route_item_img'])
Z([[6],[[7],[3,'item']],[3,'coverImage']])
Z([3,'route_item_contentbox'])
Z([[6],[[7],[3,'item']],[3,'titleTag']])
Z([3,'route_item_tags_box'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'hotTag']],[[2,'!='],[[6],[[7],[3,'item']],[3,'hotTag']],[1,'0']]])
Z([3,'route_item_hottag_img'])
Z([3,'https://pages.c-ctrip.com/you/destination/dest_travel_plan_hot@3x.png'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'hotTag']],[[2,'=='],[[6],[[7],[3,'item']],[3,'hotTag']],[1,'0']]])
Z([3,'tagItem'])
Z([[6],[[7],[3,'item']],[3,'tagList']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'tagList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'tagList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'subtitleList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'subtitleList']],[3,'length']],[1,0]]])
Z([3,'route_item_subtitle'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'subtitleList']],[1,0]],[[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'subtitleList']],[1,0]],[1,'0']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'subtitleList']],[1,1]],[[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'subtitleList']],[1,1]],[1,'0']]])
})(__WXML_GLOBAL__.ops_cached.$gwx50_6);return __WXML_GLOBAL__.ops_cached.$gwx50_6
}
function gz$gwx50_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_7)return __WXML_GLOBAL__.ops_cached.$gwx50_7
__WXML_GLOBAL__.ops_cached.$gwx50_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'destinationSpecialFoods'])
Z([[6],[[7],[3,'specialFoods']],[3,'specialFoodsList']])
Z([3,'destination-section destination-gowhere'])
Z([[6],[[7],[3,'specialFoods']],[3,'title']])
Z([[6],[[7],[3,'specialFoods']],[3,'moreSchema']])
Z(z[1])
Z([3,'*this'])
Z([3,'index'])
Z([3,'toSpecialFoodDetail'])
Z([3,'destination-scroll-item'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z(z[3])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'index']],[1,0]],[[2,'=='],[[7],[3,'index']],[1,1]]],[[2,'=='],[[7],[3,'index']],[1,2]]],[[2,'=='],[[7],[3,'index']],[1,3]]],[[2,'=='],[[7],[3,'index']],[1,4]]])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_7);return __WXML_GLOBAL__.ops_cached.$gwx50_7
}
function gz$gwx50_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_8)return __WXML_GLOBAL__.ops_cached.$gwx50_8
__WXML_GLOBAL__.ops_cached.$gwx50_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'destinationSquare'])
Z([[6],[[7],[3,'squareData']],[3,'list']])
Z([3,'outerindex'])
Z([[2,'/'],[[6],[[6],[[7],[3,'squareData']],[3,'list']],[3,'length']],[1,5]])
Z([3,'*this'])
Z([3,'innerindex'])
Z([1,5])
Z(z[4])
Z([[2,'==='],[[7],[3,'outerindex']],[1,0]])
Z([3,'toDifferChannel'])
Z([3,'square-swiper-item'])
Z([[6],[[6],[[7],[3,'squareData']],[3,'list']],[[7],[3,'innerindex']]])
Z([[2,'+'],[[7],[3,'innerindex']],[[2,'*'],[1,5],[[7],[3,'outerindex']]]])
Z([[6],[[6],[[6],[[7],[3,'squareData']],[3,'list']],[[7],[3,'innerindex']]],[3,'title']])
Z([3,'宫格'])
Z([[6],[[6],[[6],[[7],[3,'squareData']],[3,'list']],[[7],[3,'innerindex']]],[3,'appId']])
Z([3,'entry-icon-img'])
Z([[6],[[6],[[6],[[7],[3,'squareData']],[3,'list']],[[7],[3,'innerindex']]],[3,'icon']])
Z(z[16])
Z(z[17])
Z(z[9])
Z(z[10])
Z([[6],[[6],[[7],[3,'squareData']],[3,'list']],[[2,'+'],[[7],[3,'innerindex']],[[2,'*'],[1,5],[[7],[3,'outerindex']]]]])
Z(z[12])
Z([[6],[[6],[[6],[[7],[3,'squareData']],[3,'list']],[[2,'+'],[[7],[3,'innerindex']],[[2,'*'],[1,5],[[7],[3,'outerindex']]]]],[3,'title']])
Z(z[14])
Z([[6],[[6],[[6],[[7],[3,'squareData']],[3,'list']],[[4],[[5],[[2,'+'],[[7],[3,'innerindex']],[[2,'*'],[1,5],[[7],[3,'outerindex']]]]]]],[3,'appId']])
Z(z[16])
Z([[6],[[6],[[6],[[7],[3,'squareData']],[3,'list']],[[2,'+'],[[7],[3,'innerindex']],[[2,'*'],[1,5],[[7],[3,'outerindex']]]]],[3,'icon']])
Z(z[16])
Z(z[28])
})(__WXML_GLOBAL__.ops_cached.$gwx50_8);return __WXML_GLOBAL__.ops_cached.$gwx50_8
}
function gz$gwx50_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_9)return __WXML_GLOBAL__.ops_cached.$gwx50_9
__WXML_GLOBAL__.ops_cached.$gwx50_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'destinationStrategyBook'])
Z([[6],[[7],[3,'strategyData']],[3,'hasGuide']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_9);return __WXML_GLOBAL__.ops_cached.$gwx50_9
}
function gz$gwx50_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_10)return __WXML_GLOBAL__.ops_cached.$gwx50_10
__WXML_GLOBAL__.ops_cached.$gwx50_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'destinationTheme'])
Z([[6],[[7],[3,'themeData']],[3,'topRankInfoList']])
Z(z[1])
Z([3,'*this'])
Z([3,'index'])
Z([[6],[[7],[3,'themeData']],[3,'appId']])
Z([3,'toThemeDetail'])
Z([3,'destination-scroll-item'])
Z([[6],[[7],[3,'item']],[3,'topRankId']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([[6],[[7],[3,'themeData']],[3,'title']])
Z([3,''])
Z([3,'none'])
Z([3,'navigate'])
Z([[6],[[7],[3,'item']],[3,'topRankSchema']])
Z([3,'miniProgram'])
Z([3,'release'])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_10);return __WXML_GLOBAL__.ops_cached.$gwx50_10
}
function gz$gwx50_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_11)return __WXML_GLOBAL__.ops_cached.$gwx50_11
__WXML_GLOBAL__.ops_cached.$gwx50_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'destinationTrainTicket'])
Z([[6],[[7],[3,'trainData']],[3,'fromStationName']])
Z([[6],[[7],[3,'trainData']],[3,'iconUrl']])
Z([a,[3,'width: '],[[6],[[7],[3,'trainData']],[3,'iconWidth']],[3,'rpx;height: '],[[6],[[7],[3,'trainData']],[3,'iconHeight']],[3,'rpx']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_11);return __WXML_GLOBAL__.ops_cached.$gwx50_11
}
function gz$gwx50_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_12)return __WXML_GLOBAL__.ops_cached.$gwx50_12
__WXML_GLOBAL__.ops_cached.$gwx50_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'listCompilation'])
Z([3,'listCompContainer'])
Z([3,'sight'])
Z([3,'tagLevel1'])
Z([[6],[[7],[3,'listCompData']],[3,'catalog']])
Z([3,'tapTagLv1'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'listCompData']],[3,'currentTagOne']],[[7],[3,'index']]],[1,'tagItemOneOn'],[1,'tagItemOneOff']])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[2,'=='],[[6],[[7],[3,'listCompData']],[3,'currentTagOne']],[[7],[3,'index']]])
Z([[2,'<'],[[6],[[6],[[7],[3,'listCompData']],[3,'catalog']],[3,'length']],[1,3]])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'listCompData']],[3,'catalog']],[[6],[[7],[3,'listCompData']],[3,'currentTagOne']]],[3,'subTabList']],[[2,'>'],[[6],[[6],[[6],[[6],[[7],[3,'listCompData']],[3,'catalog']],[[6],[[7],[3,'listCompData']],[3,'currentTagOne']]],[3,'subTabList']],[3,'length']],[1,1]]])
Z([[6],[[6],[[6],[[7],[3,'listCompData']],[3,'catalog']],[[6],[[7],[3,'listCompData']],[3,'currentTagOne']]],[3,'subTabList']])
Z([3,'true'])
Z([3,'tapTagLv2'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'listCompData']],[3,'currentTagTwo']],[[7],[3,'index']]],[1,'tagItemTwoOn'],[1,'tagItemTwoOff']])
Z(z[7])
Z(z[8])
Z([[6],[[6],[[6],[[7],[3,'listCompData']],[3,'catalog']],[[6],[[7],[3,'listCompData']],[3,'currentTagOne']]],[3,'type']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[2,'+'],[1,'tag'],[[7],[3,'index']]])
Z([a,[3,'margin-right: '],[[2,'?:'],[[2,'=='],[[6],[[6],[[6],[[6],[[7],[3,'listCompData']],[3,'catalog']],[[6],[[7],[3,'listCompData']],[3,'currentTagOne']]],[3,'subTabList']],[3,'length']],[[2,'+'],[[7],[3,'index']],[1,1]]],[1,'36rpx'],[1,'12rpx']]])
Z([[2,'=='],[[6],[[7],[3,'listCompData']],[3,'currentTagTwo']],[[7],[3,'index']]])
Z([3,'tagTwoItem'])
Z([3,'tagTwoBgImg'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'listCompData']],[3,'currentTagTwo']],[[7],[3,'index']]],[1,'https://dimg02.c-ctrip.com/images/100n170000012nshuE634.png'],[1,'']])
Z([3,'selectItemArrow'])
Z([3,'https://dimg02.c-ctrip.com/images/100l170000012p7fu581D.png'])
Z([[2,'!='],[[6],[[7],[3,'listCompData']],[3,'currentTagTwo']],[[7],[3,'index']]])
Z(z[25])
Z(z[26])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'listCompData']],[3,'detail']],[3,'type']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'listCompData']],[3,'detail']],[3,'type']],[1,2]]],[[6],[[7],[3,'listCompData']],[3,'isNotEmpty']]],[[2,'!'],[[6],[[7],[3,'listCompData']],[3,'isLoading']]]])
Z([3,'listOneContainer'])
Z([[6],[[6],[[6],[[7],[3,'listCompData']],[3,'detail']],[3,'subTemplate1']],[3,'itemList']])
Z([3,'_goToCommentListDetail'])
Z([3,'listCard'])
Z(z[7])
Z(z[8])
Z([[6],[[7],[3,'listCompData']],[3,'currentTagTwo']])
Z(z[19])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'listCompData']],[3,'catalog']],[[6],[[7],[3,'listCompData']],[3,'currentTagOne']]],[3,'subTabList']],[[6],[[7],[3,'listCompData']],[3,'currentTagTwo']]],[3,'name']])
Z([a,[3,'margin-top:'],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'0'],[1,'32rpx']]])
Z([[6],[[7],[3,'item']],[3,'ranking']])
Z([3,'listRightBox'])
Z([[6],[[7],[3,'item']],[3,'level']])
Z([3,'lineTwo oneLineOverflow'])
Z([[6],[[7],[3,'item']],[3,'rating']])
Z([[6],[[7],[3,'item']],[3,'commentCount']])
Z(z[48])
Z([3,'lineBottom'])
Z([[6],[[7],[3,'item']],[3,'zone']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'zone']],[[6],[[7],[3,'item']],[3,'minPrice']]])
Z([[6],[[7],[3,'item']],[3,'minPrice']])
Z([[6],[[6],[[6],[[6],[[7],[3,'listCompData']],[3,'detail']],[3,'subTemplate1']],[3,'more']],[3,'text']])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'listCompData']],[3,'detail']],[3,'type']],[1,3]],[[6],[[7],[3,'listCompData']],[3,'isNotEmpty']]],[[2,'!'],[[6],[[7],[3,'listCompData']],[3,'isLoading']]]])
Z([3,'listTwoContainer'])
Z([[6],[[6],[[6],[[7],[3,'listCompData']],[3,'detail']],[3,'subTemplate3']],[3,'itemList']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,0]],[1,'tapTagLv3'],[1,'tapTagLv3More']])
Z([3,'listTwoItem'])
Z(z[8])
Z(z[39])
Z(z[19])
Z([[2,'?:'],[[2,'!'],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'more']],[3,'url']]]],[[6],[[6],[[7],[3,'item']],[3,'more']],[3,'url']],[1,'']])
Z(z[41])
Z([3,'listTwoImg'])
Z([3,'upNums'])
Z([[6],[[7],[3,'item']],[3,'likeCount']])
Z([3,'upIcon'])
Z([3,'https://dimg02.c-ctrip.com/images/100h170000012r2sn5313.png'])
Z(z[67])
Z([[6],[[7],[3,'item']],[3,'coverImage']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([3,'listTwoMoreIcon'])
Z([3,'https://pages.c-ctrip.com/you/destination/dest_linetemplate_more.png'])
Z([[2,'=='],[[6],[[7],[3,'listCompData']],[3,'currentTagThree']],[[7],[3,'index']]])
Z([3,'_goToLineDetail'])
Z([3,'listTwoDetailCard'])
Z(z[8])
Z(z[39])
Z(z[19])
Z(z[41])
Z([[6],[[6],[[6],[[6],[[6],[[6],[[7],[3,'listCompData']],[3,'detail']],[3,'subTemplate3']],[3,'itemList']],[[6],[[7],[3,'listCompData']],[3,'currentTagThree']]],[3,'more']],[3,'url']])
Z([3,'listTwoCardBg'])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'listCompData']],[3,'detail']],[3,'subTemplate3']],[3,'itemList']],[[6],[[7],[3,'listCompData']],[3,'currentTagThree']]],[3,'coverImage']])
Z([3,'jumpImg'])
Z([3,'https://dimg02.c-ctrip.com/images/100e170000012rn2d380B.png'])
Z([[6],[[7],[3,'listCompData']],[3,'isLoading']])
Z([3,'loadingImg'])
Z([3,'https://dimg02.c-ctrip.com/images/1008170000012pqy49C5D.png'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'listCompData']],[3,'isNotEmpty']]],[[2,'!'],[[6],[[7],[3,'listCompData']],[3,'isLoading']]]])
Z([3,'emptyImg'])
Z([3,'https://dimg02.c-ctrip.com/images/1009170000012rw334DDF.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx50_12);return __WXML_GLOBAL__.ops_cached.$gwx50_12
}
function gz$gwx50_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_13)return __WXML_GLOBAL__.ops_cached.$gwx50_13
__WXML_GLOBAL__.ops_cached.$gwx50_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'localGuide'])
Z([[7],[3,'localGuideData']])
Z([3,'localGuide_box'])
Z([[2,'=='],[[6],[[7],[3,'localGuideData']],[3,'subTemplateType']],[1,2]])
Z([[9],[[9],[[9],[[9],[[8],'title',[[6],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']],[3,'title']]],[[8],'weatherNo',[[6],[[6],[[6],[[7],[3,'localGuideData']],[3,'weather']],[3,'weatherInfo']],[3,'weatherNo']]]],[[8],'nightTemperature',[[6],[[6],[[6],[[7],[3,'localGuideData']],[3,'weather']],[3,'weatherInfo']],[3,'nightTemperature']]]],[[8],'dayTemperature',[[6],[[6],[[6],[[7],[3,'localGuideData']],[3,'weather']],[3,'weatherInfo']],[3,'dayTemperature']]]],[[8],'jumpTemperatureUrl',[[2,'?:'],[[6],[[6],[[6],[[7],[3,'localGuideData']],[3,'weather']],[3,'weatherInfo']],[3,'jumpUrl']],[[6],[[6],[[6],[[7],[3,'localGuideData']],[3,'weather']],[3,'weatherInfo']],[3,'jumpUrl']],[1,false]]]])
Z([3,'commonTitle'])
Z(z[3])
Z([3,'gsBox'])
Z([3,'moreShadow'])
Z([3,'https://pages.c-ctrip.com/you/destination/shadow_more_gs@3x.png'])
Z([[6],[[6],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']],[3,'section1']],[3,'itemList']])
Z([3,'goToLgBSection1Deatil'])
Z([3,'itemContentBox'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'itemId']])
Z([[6],[[7],[3,'localGuideData']],[3,'subTemplateType']])
Z([[6],[[7],[3,'item']],[3,'jumpUrl']])
Z([3,'https://pages.c-ctrip.com/you/destination/more_icon@3x.png'])
Z([3,'width: 20rpx;height: 20rpx;'])
Z([3,'goToLgBMore'])
Z([3,'moreTextIcon'])
Z(z[15])
Z([[6],[[6],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']],[3,'section1']],[3,'jumpUrl']])
Z([3,'moreImg'])
Z([3,'https://pages.c-ctrip.com/you/destination/more_gs@3x.png'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'localGuideData']],[3,'subTemplateType']],[1,2]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']]]]],[[2,'!'],[[2,'!'],[[6],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']],[3,'section2']]]]],[[2,'!'],[[2,'!'],[[6],[[6],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']],[3,'section2']],[3,'itemList']]]]],[[2,'>'],[[6],[[6],[[6],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']],[3,'section2']],[3,'itemList']],[3,'length']],[1,0]]])
Z([[6],[[6],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']],[3,'section2']],[3,'itemList']])
Z([3,'goToLgBSection2Deatil'])
Z([3,'themeItemBox'])
Z([[2,'+'],[[7],[3,'index']],[[2,'||'],[[2,'&&'],[[6],[[6],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']],[3,'section1']],[3,'itemList']],[[6],[[6],[[6],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']],[3,'section1']],[3,'itemList']],[3,'length']]],[1,0]]])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[13])
Z([a,[3,'margin-left: '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[1,0]],[1,16],[1,8]],[3,'rpx; margin-right: '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[6],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']],[3,'section1']],[3,'itemList']],[3,'length']],[1,1]]],[1,16],[1,0]],[3,'rpx']])
Z([3,'contentBox'])
Z([3,'themeItemBgImg'])
Z([[6],[[7],[3,'item']],[3,'coverImage']])
Z([3,'talentStrategy'])
Z([3,'portrait'])
Z([[6],[[7],[3,'item']],[3,'portraitList']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'portraitList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'portraitList']],[3,'length']],[1,0]]])
Z(z[39])
Z(z[13])
Z([[7],[3,'portrait']])
Z([a,[3,'left: '],[[2,'*'],[[7],[3,'index']],[1,6]],[3,'rpx;']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'participate']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'participate']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'localGuideData']],[[2,'=='],[[6],[[7],[3,'localGuideData']],[3,'subTemplateType']],[1,1]]],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']]],[[6],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']],[3,'itemList']]])
Z([3,'content_box'])
Z([3,'true'])
Z([[6],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']],[3,'jumpUrl']])
Z([3,'goToLgAMore'])
Z([3,'left_touch_box'])
Z(z[50])
Z(z[15])
Z([3,'left_box'])
Z([3,'extra_img'])
Z([3,'https://pages.c-ctrip.com/you/destination/local_guide_bg@3x.png'])
Z([3,'mainTitle'])
Z([3,'https://pages.c-ctrip.com/you/destination/local_guide_text@3x.png'])
Z([3,'ic_oval'])
Z([3,'https://pages.c-ctrip.com/you/destination/ic_more@3x.png'])
Z([[6],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']],[3,'itemList']])
Z([[2,'==='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,0]])
Z([3,'two_cards_box'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([3,'icon_top'])
Z(z[65])
Z([[6],[[6],[[6],[[6],[[7],[3,'localGuideData']],[3,'subTemplate']],[3,'itemList']],[[2,'+'],[[7],[3,'index']],[1,1]]],[3,'icon']])
Z([3,'icon_bottom'])
Z(z[68])
})(__WXML_GLOBAL__.ops_cached.$gwx50_13);return __WXML_GLOBAL__.ops_cached.$gwx50_13
}
function gz$gwx50_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_14)return __WXML_GLOBAL__.ops_cached.$gwx50_14
__WXML_GLOBAL__.ops_cached.$gwx50_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'playLiveEatListComponent'])
Z([3,'play-live-eat-list'])
Z([3,'sight'])
Z([3,'tab'])
Z([[6],[[7],[3,'playLiveEatList']],[3,'data']])
Z([3,'tabPlayClick'])
Z([a,[[2,'||'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'playLiveEatList']],[3,'tabIndex']],[[7],[3,'index']]],[1,'tab_index_choose']],[1,'']],[3,' tab_index']])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'tabType']])
Z([3,'tab_image'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'tabType']],[1,'SIGHT']],[1,'https://dimg04.c-ctrip.com/images/0104j120008qi4ffwF1BD.png'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'tabType']],[1,'HOTEL']],[1,'https://dimg04.c-ctrip.com/images/01016120008qi47foA0F7.png'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'tabType']],[1,'RESTAURANT']],[1,'https://dimg04.c-ctrip.com/images/01045120008qi4umk8BA4.png'],[1,'']]]])
Z([a,[3,'display : '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'playLiveEatList']],[3,'tabIndex']],[[7],[3,'index']]],[1,'block'],[1,'none']]])
Z([[2,'=='],[[6],[[7],[3,'playLiveEatList']],[3,'tabIndex']],[[7],[3,'index']]])
Z([[2,'<'],[[6],[[6],[[7],[3,'playLiveEatList']],[3,'data']],[3,'length']],[1,3]])
Z([3,'tab_list'])
Z([[6],[[7],[3,'playLiveEatList']],[3,'loading']])
Z([3,'loadingImg'])
Z([3,'https://dimg02.c-ctrip.com/images/1008170000012pqy49C5D.png'])
Z([[6],[[6],[[6],[[7],[3,'playLiveEatList']],[3,'data']],[[6],[[7],[3,'playLiveEatList']],[3,'tabIndex']]],[3,'hotRecommendItemList']])
Z([3,'tabPlayClickGo'])
Z([3,'tab_data_list'])
Z([[6],[[7],[3,'item']],[3,'jumpUrl']])
Z(z[22])
Z([3,'tab_data_image'])
Z([a,[3,'background-image : url('],[[6],[[7],[3,'item']],[3,'coverImage']],[3,')']])
Z([[6],[[7],[3,'item']],[3,'bossRecommendTagText']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'bossRecommendTagIcon']]]])
Z([[6],[[7],[3,'item']],[3,'bossRecommendTagIcon']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'aroundTag']]]])
Z([3,'tab_data_body'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'level']]]])
Z([3,'tab_data_body_grade'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'hotScore']]]])
Z([3,'hotScoreFire'])
Z([3,'https://dimg04.c-ctrip.com/images/01015120009wh706zFEF8.png'])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'hotScore']]]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'commentScore']]]]])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'commentScore']]]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'commentCount']]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'commentScore']]]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'hotScore']]]]],[[2,'!'],[[6],[[7],[3,'item']],[3,'commentCount']]]])
Z([3,'tab_data_body_label'])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'ranking']]]],[[2,'!=='],[[12],[[6],[[7],[3,'JSON']],[3,'stringify']],[[5],[[6],[[7],[3,'item']],[3,'ranking']]]],[1,'{}']]])
Z(z[20])
Z([a,[3,'tab_data_body_label_first '],[[2,'?:'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'playLiveEatList']],[3,'data']],[[6],[[7],[3,'playLiveEatList']],[3,'tabIndex']]],[3,'tabType']],[1,'RESTAURANT']],[1,'tab_data_body_label_first_res'],[1,'']]])
Z([[6],[[6],[[7],[3,'item']],[3,'ranking']],[3,'rankJumpUrl']])
Z([3,'true'])
Z([a,[3,'background-color : '],[[2,'?:'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'playLiveEatList']],[3,'data']],[[6],[[7],[3,'playLiveEatList']],[3,'tabIndex']]],[3,'tabType']],[1,'RESTAURANT']],[1,'#C82C2C10'],[1,'#ffeedf']],[3,';color:'],[[2,'?:'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'playLiveEatList']],[3,'data']],[[6],[[7],[3,'playLiveEatList']],[3,'tabIndex']]],[3,'tabType']],[1,'RESTAURANT']],[1,'#C82C2C'],[1,'#673114']]])
Z([[6],[[6],[[7],[3,'item']],[3,'ranking']],[3,'rankIcon']])
Z([3,'image1'])
Z(z[46])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'playLiveEatList']],[3,'data']],[[6],[[7],[3,'playLiveEatList']],[3,'tabIndex']]],[3,'tabType']],[1,'RESTAURANT']])
Z([3,'image2'])
Z([[2,'?:'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'playLiveEatList']],[3,'data']],[[6],[[7],[3,'playLiveEatList']],[3,'tabIndex']]],[3,'tabType']],[1,'RESTAURANT']],[1,'https://pages.c-ctrip.com/you/destination/more_red@3x.png'],[[6],[[6],[[7],[3,'item']],[3,'ranking']],[3,'rankMoreIcon']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'ranking']]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'shortFeature']]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'ranking']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'shortFeature']]]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'tagList']]]]])
Z([[6],[[7],[3,'item']],[3,'recommendContent']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'recommendAuthor']]]])
Z([3,'tab_data_body_vips_recommendAuthor'])
Z([3,'avatar'])
Z([[6],[[6],[[7],[3,'item']],[3,'recommendAuthor']],[3,'avatar']])
Z([3,'vIcon'])
Z([[6],[[6],[[7],[3,'item']],[3,'recommendAuthor']],[3,'vIcon']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'recommendContent']]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'packageName']]]]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'recommendContent']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'packageName']]]])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'zoneName']]]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'distance']]]]])
Z([[2,'!'],[[2,'!'],[[6],[[6],[[6],[[7],[3,'playLiveEatList']],[3,'data']],[[6],[[7],[3,'playLiveEatList']],[3,'tabIndex']]],[3,'more']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx50_14);return __WXML_GLOBAL__.ops_cached.$gwx50_14
}
function gz$gwx50_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_15)return __WXML_GLOBAL__.ops_cached.$gwx50_15
__WXML_GLOBAL__.ops_cached.$gwx50_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'commonTitle'])
Z([3,'route_title_box'])
Z([[7],[3,'moretext']])
Z([3,'_goToRouteMore'])
Z([3,'route_more_box'])
Z([[7],[3,'moreurl']])
Z([3,'route_more_icon'])
Z([[7],[3,'moreicon']])
Z([[7],[3,'jumpTemperatureUrl']])
Z([[2,'?:'],[[2,'>='],[[7],[3,'weatherNo']],[1,0]],[[2,'+'],[[2,'+'],[1,'https://pages.c-ctrip.com/you/weather/ctriphomepageicon/'],[[2,'?:'],[[2,'>'],[[7],[3,'weatherNo']],[1,9]],[[7],[3,'weatherNo']],[[2,'+'],[1,'0'],[[7],[3,'weatherNo']]]]],[1,'.png']],[1,'']])
Z([3,'width:44rpx;height:44rpx;z-index: 99;'])
})(__WXML_GLOBAL__.ops_cached.$gwx50_15);return __WXML_GLOBAL__.ops_cached.$gwx50_15
}
function gz$gwx50_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_16)return __WXML_GLOBAL__.ops_cached.$gwx50_16
__WXML_GLOBAL__.ops_cached.$gwx50_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'waterfall'])
Z([3,'wf-container'])
Z([[7],[3,'waterfallLeftList']])
Z([a,[3,'left'],[[7],[3,'index']]])
Z([3,'jumpToDetail'])
Z([3,'wf-item-inner'])
Z([[6],[[7],[3,'item']],[3,'articleId']])
Z([a,[3,'左'],z[3][2]])
Z(z[0])
Z([a,[3,'itemimg '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isVideo']],[1,'isvideo'],[1,'']]])
Z([3,'img'])
Z([3,'true'])
Z([3,'aspectFill'])
Z([[6],[[6],[[7],[3,'item']],[3,'image']],[3,'url']])
Z([a,[3,'width:'],[[6],[[6],[[7],[3,'item']],[3,'image']],[3,'picWidth']],[3,'rpx;height: '],[[6],[[6],[[7],[3,'item']],[3,'image']],[3,'picHeight']],[3,'rpx']])
Z([[6],[[7],[3,'item']],[3,'poiName']])
Z([3,'infotext'])
Z([[12],[[6],[[7],[3,'pageFuntion']],[3,'assembleEmojiObj']],[[5],[[5],[[7],[3,'item']]],[1,'title']]])
Z([3,'linewrap'])
Z([3,'rel_head_img_wrap'])
Z([3,'rel_head_img '])
Z([[6],[[6],[[7],[3,'item']],[3,'author']],[3,'avatUrl']])
Z([[6],[[6],[[7],[3,'item']],[3,'author']],[3,'vIcon']])
Z([3,'rel_head_img_vIcon '])
Z(z[22])
Z([3,'toPraise'])
Z([3,'praisecount'])
Z(z[6])
Z([[6],[[7],[3,'item']],[3,'isLike']])
Z([[6],[[7],[3,'item']],[3,'itemIndex']])
Z([3,'relatedArticle'])
Z(z[28])
Z([[6],[[7],[3,'item']],[3,'showAnimation']])
Z(z[10])
Z([3,'https://pages.c-ctrip.com/you/livestream/lvpai_detail_commentprised.png'])
Z(z[10])
Z([3,'https://pages.c-ctrip.com/you/livestream/lvpai_detail_commentprise.png'])
Z([[7],[3,'waterfallRightList']])
Z([a,[3,'right'],z[3][2]])
Z([[2,'?:'],[[2,'>'],[[6],[[7],[3,'waterfallRightList']],[3,'length']],[1,1]],[[2,'==='],[[7],[3,'index']],[1,1]],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'waterfallRightList']],[3,'length']],[1,1]]]])
Z([3,'getWXAdData'])
Z([[2,'*'],[[2,'/'],[[7],[3,'adWidth3']],[1,3]],[1,4]])
Z([3,'01011TUOYRH0181XQCDSUZYEIOV'])
Z([[7],[3,'adWidth3']])
Z(z[4])
Z(z[5])
Z(z[6])
Z([a,[3,'右'],z[3][2]])
Z(z[0])
Z([a,z[9][1],z[9][2]])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z([a,z[14][1],z[14][2],z[14][3],z[14][4],z[14][5]])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[22])
Z(z[25])
Z(z[26])
Z(z[6])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[28])
Z(z[32])
Z(z[10])
Z(z[34])
Z(z[10])
Z(z[36])
})(__WXML_GLOBAL__.ops_cached.$gwx50_16);return __WXML_GLOBAL__.ops_cached.$gwx50_16
}
function gz$gwx50_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_17)return __WXML_GLOBAL__.ops_cached.$gwx50_17
__WXML_GLOBAL__.ops_cached.$gwx50_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'searchAlphabetBar'])
Z([[7],[3,'searchAlphabetBarList']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_17);return __WXML_GLOBAL__.ops_cached.$gwx50_17
}
function gz$gwx50_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_18)return __WXML_GLOBAL__.ops_cached.$gwx50_18
__WXML_GLOBAL__.ops_cached.$gwx50_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'searchCityList'])
Z([[7],[3,'searchAllCityList']])
Z(z[1])
Z([[7],[3,'key']])
Z([[6],[[7],[3,'item']],[3,'categoryList']])
Z(z[3])
Z([3,'searchCityJump'])
Z([3,'searchcitylist-info'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'cityEname']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_18);return __WXML_GLOBAL__.ops_cached.$gwx50_18
}
function gz$gwx50_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_19)return __WXML_GLOBAL__.ops_cached.$gwx50_19
__WXML_GLOBAL__.ops_cached.$gwx50_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'searchHotCityList']])
Z([3,'searchHotList'])
})(__WXML_GLOBAL__.ops_cached.$gwx50_19);return __WXML_GLOBAL__.ops_cached.$gwx50_19
}
function gz$gwx50_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_20)return __WXML_GLOBAL__.ops_cached.$gwx50_20
__WXML_GLOBAL__.ops_cached.$gwx50_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'searchInput'])
})(__WXML_GLOBAL__.ops_cached.$gwx50_20);return __WXML_GLOBAL__.ops_cached.$gwx50_20
}
function gz$gwx50_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_21)return __WXML_GLOBAL__.ops_cached.$gwx50_21
__WXML_GLOBAL__.ops_cached.$gwx50_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'searchResult'])
Z([[2,'||'],[[7],[3,'searchResultLocationList']],[[7],[3,'searchResultPoiList']]])
Z([3,'searchresult-scroll'])
Z([[2,'!'],[[6],[[7],[3,'searchResultLocationList']],[3,'length']]])
Z([3,'index'])
Z([[7],[3,'searchResultLocationList']])
Z([[7],[3,'key']])
Z([3,'tagIndex'])
Z([3,'tagItem'])
Z([[6],[[7],[3,'item']],[3,'subLocations']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'showRows']],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'showRows']]],[[2,'==='],[[7],[3,'tagIndex']],[1,0]]]])
Z([3,'searchResultJump'])
Z([3,'searchresult-item'])
Z([[6],[[7],[3,'tagItem']],[3,'unionName']])
Z([[6],[[7],[3,'tagItem']],[3,'districtId']])
Z([[6],[[7],[3,'tagItem']],[3,'isOverSeas']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'subLocations']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'subLocations']],[3,'length']],[1,1]]])
Z([3,'openOrClosed'])
Z(z[12])
Z([[7],[3,'index']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'showRows']]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'showRows']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx50_21);return __WXML_GLOBAL__.ops_cached.$gwx50_21
}
function gz$gwx50_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_22)return __WXML_GLOBAL__.ops_cached.$gwx50_22
__WXML_GLOBAL__.ops_cached.$gwx50_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'searchTab'])
Z([[2,'?:'],[[7],[3,'isHiddenTabBar']],[1,false],[1,true]])
})(__WXML_GLOBAL__.ops_cached.$gwx50_22);return __WXML_GLOBAL__.ops_cached.$gwx50_22
}
__WXML_GLOBAL__.ops_set.$gwx50=z;
__WXML_GLOBAL__.ops_init.$gwx50=true;
var nv_require=function(){var nnm={"m_./pages/you/destinationpage/common/desTemplate/waterfall/waterfall.wxml:pageFuntion":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/you/destinationpage/common/desTemplate/waterfall/waterfall.wxml']={};
f_['./pages/you/destinationpage/common/desTemplate/waterfall/waterfall.wxml']['pageFuntion'] =nv_require("m_./pages/you/destinationpage/common/desTemplate/waterfall/waterfall.wxml:pageFuntion");
function np_0(){var nv_module={nv_exports:{}};function nv_formateNum(nv_num){var nv_result;if (nv_num == 0 || nv_num == undefined){return(0)};if (nv_num >= 10000000){nv_num = (nv_num / 10000000).nv_toFixed(1);nv_result = nv_num + "kw"} else if (nv_num >= 10000){nv_num = (nv_num / 10000).nv_toFixed(1);nv_result = nv_num + "w"} else {nv_result = nv_num};return(nv_result)};function nv_assembleEmojiObj(nv_obj,nv_keyword,nv_styleOptions){var nv_titleWrapperStyle = 'font-size: 14px; line-height: 21px; color: #222; padding-top: 5px; -webkit-box-orient: vertical; overflow: hidden; white-space: nowrap; text-overflow: ellipsis;';var nv_titleCemojiStyle = 'height: 18px;vertical-align: text-bottom';var nv_emojiObj = ({nv_text:'',nv_wrapperStyle:nv_titleWrapperStyle,nv_cemojiStyle:nv_titleCemojiStyle,});if (nv_obj){nv_emojiObj.nv_text = nv_obj[((nt_0=(nv_keyword),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];if (nv_styleOptions){nv_emojiObj.nv_wrapperStyle = nv_styleOptions.nv_wrapperStyle;nv_emojiObj.nv_cemojiStyle = nv_styleOptions.nv_cemojiStyle}};return(nv_emojiObj)};nv_module.nv_exports = ({nv_formateNum:nv_formateNum,nv_assembleEmojiObj:nv_assembleEmojiObj,});return nv_module.nv_exports;}

var x=['./pages/you/destinationpage/common/desTemplate/compassGuideV2Component.wxml','./pages/you/destinationpage/common/desTemplate/destinationAsk.wxml','template/commonTitle.wxml','./pages/you/destinationpage/common/desTemplate/destinationBanner.wxml','./pages/you/destinationpage/common/desTemplate/destinationGowhere.wxml','./pages/you/destinationpage/common/desTemplate/destinationHotel.wxml','./pages/you/destinationpage/common/desTemplate/destinationRoute.wxml','./pages/you/destinationpage/common/desTemplate/destinationSpecialFoods.wxml','./pages/you/destinationpage/common/desTemplate/destinationSquare.wxml','./pages/you/destinationpage/common/desTemplate/destinationStrategyBook.wxml','./pages/you/destinationpage/common/desTemplate/destinationTheme.wxml','./pages/you/destinationpage/common/desTemplate/destinationTrainTicket.wxml','./pages/you/destinationpage/common/desTemplate/listCompilation.wxml','./pages/you/destinationpage/common/desTemplate/localGuide.wxml','./pages/you/destinationpage/common/desTemplate/playLiveEatListComponent.wxml','./pages/you/destinationpage/common/desTemplate/template/commonTitle.wxml','./pages/you/destinationpage/common/desTemplate/waterfall/waterfall.wxml','./pages/you/place/searchcity/template/searchAlphabetBar.wxml','./pages/you/place/searchcity/template/searchCityList.wxml','./pages/you/place/searchcity/template/searchHotList.wxml','./pages/you/place/searchcity/template/searchInput.wxml','./pages/you/place/searchcity/template/searchResult.wxml','./pages/you/place/searchcity/template/searchTab.wxml'];d_[x[0]]={}
d_[x[0]]["compassGuideModuleV2Component"]=function(e,s,r,gg){
var z=gz$gwx50_1()
var b=x[0]+':compassGuideModuleV2Component'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/compassGuideV2Component.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',2,'id',1],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
var hG=_mz(z,'cimage',['class',5,'src',1],[],e,s,gg)
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,7,e,s,gg)){cF.wxVkey=1
var oH=_mz(z,'view',['bindtap',8,'class',1,'data-appurl',2,'data-h5url',3],[],e,s,gg)
var cI=_mz(z,'cimage',['class',12,'src',1],[],e,s,gg)
_(oH,cI)
_(cF,oH)
}
cF.wxXCkey=1
cF.wxXCkey=3
_(xC,fE)
var oJ=_v()
_(xC,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_v()
_(eN,oP)
if(_oz(z,15,tM,aL,gg)){oP.wxVkey=1
var xQ=_mz(z,'view',['bindtap',16,'class',1,'data-appurl',2,'data-h5url',3,'style',4],[],tM,aL,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,21,tM,aL,gg)){oR.wxVkey=1
var fS=_mz(z,'cimage',['class',22,'src',1,'style',2],[],tM,aL,gg)
_(oR,fS)
}
oR.wxXCkey=1
oR.wxXCkey=3
_(oP,xQ)
}
oP.wxXCkey=1
oP.wxXCkey=3
return eN
}
oJ.wxXCkey=4
_2z(z,14,lK,e,s,gg,oJ,'item','index','')
var oD=_v()
_(xC,oD)
if(_oz(z,25,e,s,gg)){oD.wxVkey=1
var cT=_v()
_(oD,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_v()
_(oX,aZ)
if(_oz(z,27,cW,oV,gg)){aZ.wxVkey=1
}
aZ.wxXCkey=1
return oX
}
cT.wxXCkey=2
_2z(z,26,hU,e,s,gg,cT,'item','index','')
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx50_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["destinationAsk"]=function(e,s,r,gg){
var z=gz$gwx50_2()
var b=x[1]+':destinationAsk'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/destinationAsk.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',2,'id',1],[],e,s,gg)
var fE=_v()
_(xC,fE)
var cF=_oz(z,5,e,s,gg)
var hG=_gd(x[1],cF,e_,d_)
if(hG){
var oH=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[1],5,22)
var cI=_v()
_(xC,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_mz(z,'view',['bindtap',8,'class',1,'data-detail-url',2,'data-itemid',3,'data-itemindex',4],[],aL,lK,gg)
var oP=_mz(z,'cimage',['class',13,'src',1],[],aL,lK,gg)
_(bO,oP)
var xQ=_n('view')
_rz(z,xQ,'class',15,aL,lK,gg)
var oR=_mz(z,'cimage',['class',16,'src',1],[],aL,lK,gg)
_(xQ,oR)
var fS=_n('view')
_rz(z,fS,'class',18,aL,lK,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,19,aL,lK,gg)){cT.wxVkey=1
var lY=_mz(z,'cimage',['class',20,'src',1],[],aL,lK,gg)
_(cT,lY)
}
var hU=_v()
_(fS,hU)
if(_oz(z,22,aL,lK,gg)){hU.wxVkey=1
}
var oV=_v()
_(fS,oV)
if(_oz(z,23,aL,lK,gg)){oV.wxVkey=1
}
var cW=_v()
_(fS,cW)
if(_oz(z,24,aL,lK,gg)){cW.wxVkey=1
var aZ=_mz(z,'cimage',['class',25,'src',1],[],aL,lK,gg)
_(cW,aZ)
}
var oX=_v()
_(fS,oX)
if(_oz(z,27,aL,lK,gg)){oX.wxVkey=1
var t1=_mz(z,'cimage',['class',28,'src',1],[],aL,lK,gg)
_(oX,t1)
}
cT.wxXCkey=1
cT.wxXCkey=3
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
cW.wxXCkey=3
oX.wxXCkey=1
oX.wxXCkey=3
_(xQ,fS)
_(bO,xQ)
var e2=_n('view')
_rz(z,e2,'class',30,aL,lK,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,31,aL,lK,gg)){b3.wxVkey=1
var x5=_mz(z,'cimage',['class',32,'src',1],[],aL,lK,gg)
_(b3,x5)
}
var o4=_v()
_(e2,o4)
if(_oz(z,34,aL,lK,gg)){o4.wxVkey=1
var o6=_mz(z,'cimage',['class',35,'src',1],[],aL,lK,gg)
_(o4,o6)
}
b3.wxXCkey=1
b3.wxXCkey=3
o4.wxXCkey=1
o4.wxXCkey=3
_(bO,e2)
_(tM,bO)
return tM
}
cI.wxXCkey=4
_2z(z,6,oJ,e,s,gg,cI,'item','index','{{item.itemId}}')
var oD=_v()
_(xC,oD)
if(_oz(z,37,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx50_2()
var xC=e_[x[1]].i
_ai(xC,x[2],e_,x[1],1,1)
xC.pop()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[x[2]],ic:[]}
d_[x[3]]={}
d_[x[3]]["destinationBanner"]=function(e,s,r,gg){
var z=gz$gwx50_3()
var b=x[3]+':destinationBanner'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/destinationBanner.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'div',['bindtap',2,'class',1],[],e,s,gg)
var oD=_mz(z,'cimage',['class',4,'src',1],[],e,s,gg)
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx50_3()
return r
}
e_[x[3]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["destinationGowhere"]=function(e,s,r,gg){
var z=gz$gwx50_4()
var b=x[4]+':destinationGowhere'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/destinationGowhere.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'view',['bindtap',5,'class',1,'data-sightschema',2,'data-ubtitemid',3,'data-ubtname',4,'data-ubttitle',5],[],cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,11,cF,fE,gg)){oJ.wxVkey=1
}
var lK=_n('cimage')
_rz(z,lK,'src',12,cF,fE,gg)
_(cI,lK)
oJ.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=4
_2z(z,2,oD,e,s,gg,xC,'item','index','*this')
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx50_4()
return r
}
e_[x[4]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["destinationHotel"]=function(e,s,r,gg){
var z=gz$gwx50_5()
var b=x[5]+':destinationHotel'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/destinationHotel.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_mz(z,'view',['bindtap',6,'class',1,'data-hoteldetail',2,'data-ubtitemid',3,'data-ubtname',4,'data-ubttitle',5],[],oH,hG,gg)
var aL=_n('cimage')
_rz(z,aL,'src',12,oH,hG,gg)
_(lK,aL)
var tM=_n('view')
_rz(z,tM,'class',13,oH,hG,gg)
var bO=_n('view')
_rz(z,bO,'class',14,oH,hG,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,15,oH,hG,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,16,oH,hG,gg)){xQ.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(tM,bO)
var eN=_v()
_(tM,eN)
if(_oz(z,17,oH,hG,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
_(lK,tM)
_(cI,lK)
return cI
}
fE.wxXCkey=4
_2z(z,3,cF,e,s,gg,fE,'item','index','*this')
var oD=_v()
_(xC,oD)
if(_oz(z,18,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx50_5()
return r
}
e_[x[5]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["destinationRoute"]=function(e,s,r,gg){
var z=gz$gwx50_6()
var b=x[6]+':destinationRoute'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/destinationRoute.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',2,'data-modulename',1,'id',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,5,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
var cF=_oz(z,7,e,s,gg)
var hG=_gd(x[6],cF,e_,d_)
if(hG){
var oH=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[6],6,22)
}
var cI=_v()
_(xC,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_mz(z,'view',['bindtap',9,'class',1,'data-itemid',2,'data-itemindex',3,'data-jumpurl',4,'style',5],[],aL,lK,gg)
var oP=_mz(z,'cimage',['class',15,'src',1],[],aL,lK,gg)
_(bO,oP)
var xQ=_n('view')
_rz(z,xQ,'class',17,aL,lK,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,18,aL,lK,gg)){oR.wxVkey=1
}
var cT=_n('view')
_rz(z,cT,'class',19,aL,lK,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,20,aL,lK,gg)){hU.wxVkey=1
var cW=_mz(z,'cimage',['class',21,'src',1],[],aL,lK,gg)
_(hU,cW)
}
var oV=_v()
_(cT,oV)
if(_oz(z,23,aL,lK,gg)){oV.wxVkey=1
}
var oX=_v()
_(cT,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
if(_oz(z,26,t1,aZ,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
return e2
}
oX.wxXCkey=2
_2z(z,25,lY,aL,lK,gg,oX,'tagItem','index','')
hU.wxXCkey=1
hU.wxXCkey=3
oV.wxXCkey=1
_(xQ,cT)
var fS=_v()
_(xQ,fS)
if(_oz(z,27,aL,lK,gg)){fS.wxVkey=1
var x5=_n('view')
_rz(z,x5,'class',28,aL,lK,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,29,aL,lK,gg)){o6.wxVkey=1
}
var f7=_v()
_(x5,f7)
if(_oz(z,30,aL,lK,gg)){f7.wxVkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
_(fS,x5)
}
oR.wxXCkey=1
fS.wxXCkey=1
_(bO,xQ)
_(tM,bO)
return tM
}
cI.wxXCkey=4
_2z(z,8,oJ,e,s,gg,cI,'item','index','')
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx50_6()
var oH=e_[x[6]].i
_ai(oH,x[2],e_,x[6],1,1)
oH.pop()
return r
}
e_[x[6]]={f:m5,j:[],i:[],ti:[x[2]],ic:[]}
d_[x[7]]={}
d_[x[7]]["destinationSpecialFoods"]=function(e,s,r,gg){
var z=gz$gwx50_7()
var b=x[7]+':destinationSpecialFoods'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/destinationSpecialFoods.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',2,'data-modulename',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_mz(z,'view',['bindtap',8,'class',1,'data-foodDetailSchema',2,'data-ubttitle',3],[],oH,hG,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,12,oH,hG,gg)){aL.wxVkey=1
}
var tM=_n('cimage')
_rz(z,tM,'src',13,oH,hG,gg)
_(lK,tM)
aL.wxXCkey=1
_(cI,lK)
return cI
}
fE.wxXCkey=4
_2z(z,5,cF,e,s,gg,fE,'item','index','*this')
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx50_7()
return r
}
e_[x[7]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
d_[x[8]]["destinationSquare"]=function(e,s,r,gg){
var z=gz$gwx50_8()
var b=x[8]+':destinationSquare'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/destinationSquare.wxml"],"",1)
if(p_[b]){_wl(b,x[8]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_v()
_(tM,bO)
if(_oz(z,8,aL,lK,gg)){bO.wxVkey=1
var oP=_mz(z,'view',['bindtap',9,'class',1,'data-channelinfo',2,'data-ubtindex',3,'data-ubtname',4,'data-ubttitle',5],[],aL,lK,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,15,aL,lK,gg)){xQ.wxVkey=1
var oR=_mz(z,'cimage',['class',16,'src',1],[],aL,lK,gg)
_(xQ,oR)
}
else{xQ.wxVkey=2
var fS=_mz(z,'cimage',['class',18,'src',1],[],aL,lK,gg)
_(xQ,fS)
}
xQ.wxXCkey=1
xQ.wxXCkey=3
xQ.wxXCkey=3
_(bO,oP)
}
else{bO.wxVkey=2
var cT=_mz(z,'view',['bindtap',20,'class',1,'data-channelinfo',2,'data-ubtindex',3,'data-ubtname',4,'data-ubttitle',5],[],aL,lK,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,26,aL,lK,gg)){hU.wxVkey=1
var oV=_mz(z,'cimage',['class',27,'src',1],[],aL,lK,gg)
_(hU,oV)
}
else{hU.wxVkey=2
var cW=_mz(z,'cimage',['class',29,'src',1],[],aL,lK,gg)
_(hU,cW)
}
hU.wxXCkey=1
hU.wxXCkey=3
hU.wxXCkey=3
_(bO,cT)
}
bO.wxXCkey=1
bO.wxXCkey=3
bO.wxXCkey=3
return tM
}
cI.wxXCkey=4
_2z(z,6,oJ,cF,fE,gg,cI,'innerindex','index','*this')
return hG
}
xC.wxXCkey=4
_2z(z,3,oD,e,s,gg,xC,'outerindex','index','*this')
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx50_8()
return r
}
e_[x[8]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
d_[x[9]]["destinationStrategyBook"]=function(e,s,r,gg){
var z=gz$gwx50_9()
var b=x[9]+':destinationStrategyBook'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/destinationStrategyBook.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m8=function(e,s,r,gg){
var z=gz$gwx50_9()
return r
}
e_[x[9]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
d_[x[10]]["destinationTheme"]=function(e,s,r,gg){
var z=gz$gwx50_10()
var b=x[10]+':destinationTheme'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/destinationTheme.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'navigator',['appId',5,'bindtap',1,'class',2,'data-ubtitemid',3,'data-ubtname',4,'data-ubttitle',5,'extraData',6,'hoverClass',7,'openType',8,'path',9,'target',10,'version',11],[],cF,fE,gg)
var oJ=_n('cimage')
_rz(z,oJ,'src',17,cF,fE,gg)
_(cI,oJ)
_(hG,cI)
return hG
}
xC.wxXCkey=4
_2z(z,2,oD,e,s,gg,xC,'item','index','*this')
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx50_10()
return r
}
e_[x[10]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
d_[x[11]]["destinationTrainTicket"]=function(e,s,r,gg){
var z=gz$gwx50_11()
var b=x[11]+':destinationTrainTicket'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/destinationTrainTicket.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'cimage',['src',2,'style',1],[],e,s,gg)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx50_11()
return r
}
e_[x[11]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
d_[x[12]]["listCompilation"]=function(e,s,r,gg){
var z=gz$gwx50_12()
var b=x[12]+':listCompilation'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/listCompilation.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',3,e,s,gg)
var oJ=_v()
_(oH,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_mz(z,'view',['bindtap',5,'class',1,'data-_data',2,'data-idx',3,'data-itemtype',4],[],tM,aL,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,10,tM,aL,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
_(eN,oP)
return eN
}
oJ.wxXCkey=2
_2z(z,4,lK,e,s,gg,oJ,'item','index','')
var cI=_v()
_(oH,cI)
if(_oz(z,11,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
_(oB,oH)
var xC=_v()
_(oB,xC)
if(_oz(z,12,e,s,gg)){xC.wxVkey=1
var oR=_v()
_(xC,oR)
var fS=function(hU,cT,oV,gg){
var oX=_v()
_(oV,oX)
if(_oz(z,14,hU,cT,gg)){oX.wxVkey=1
var lY=_mz(z,'view',['bindtap',15,'class',1,'data-_data',2,'data-idx',3,'data-itemtype',4,'data-tabrankname',5,'id',6,'style',7],[],hU,cT,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,23,hU,cT,gg)){aZ.wxVkey=1
var e2=_n('view')
_rz(z,e2,'class',24,hU,cT,gg)
var b3=_mz(z,'cimage',['class',25,'src',1],[],hU,cT,gg)
_(e2,b3)
var o4=_mz(z,'cimage',['class',27,'src',1],[],hU,cT,gg)
_(e2,o4)
_(aZ,e2)
}
var t1=_v()
_(lY,t1)
if(_oz(z,29,hU,cT,gg)){t1.wxVkey=1
var x5=_mz(z,'cimage',['class',30,'src',1],[],hU,cT,gg)
_(t1,x5)
}
aZ.wxXCkey=1
aZ.wxXCkey=3
t1.wxXCkey=1
t1.wxXCkey=3
_(oX,lY)
}
oX.wxXCkey=1
oX.wxXCkey=3
return oV
}
oR.wxXCkey=4
_2z(z,13,fS,e,s,gg,oR,'item','index','')
}
var oD=_v()
_(oB,oD)
if(_oz(z,32,e,s,gg)){oD.wxVkey=1
var o6=_n('view')
_rz(z,o6,'class',33,e,s,gg)
var c8=_v()
_(o6,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_mz(z,'view',['bindtap',35,'class',1,'data-commentListData',2,'data-idx',3,'data-idx2',4,'data-itemtype',5,'data-tabrankname',6,'style',7],[],cAB,o0,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,43,cAB,o0,gg)){tEB.wxVkey=1
}
var eFB=_n('view')
_rz(z,eFB,'class',44,cAB,o0,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,45,cAB,o0,gg)){bGB.wxVkey=1
}
var oHB=_n('view')
_rz(z,oHB,'class',46,cAB,o0,gg)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,47,cAB,o0,gg)){xIB.wxVkey=1
}
var oJB=_v()
_(oHB,oJB)
if(_oz(z,48,cAB,o0,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(oHB,fKB)
if(_oz(z,49,cAB,o0,gg)){fKB.wxVkey=1
}
xIB.wxXCkey=1
oJB.wxXCkey=1
fKB.wxXCkey=1
_(eFB,oHB)
var cLB=_n('view')
_rz(z,cLB,'class',50,cAB,o0,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,51,cAB,o0,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(cLB,oNB)
if(_oz(z,52,cAB,o0,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(cLB,cOB)
if(_oz(z,53,cAB,o0,gg)){cOB.wxVkey=1
}
hMB.wxXCkey=1
oNB.wxXCkey=1
cOB.wxXCkey=1
_(eFB,cLB)
bGB.wxXCkey=1
_(aDB,eFB)
tEB.wxXCkey=1
_(oBB,aDB)
return oBB
}
c8.wxXCkey=2
_2z(z,34,h9,e,s,gg,c8,'item','index','')
var f7=_v()
_(o6,f7)
if(_oz(z,54,e,s,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
_(oD,o6)
}
var fE=_v()
_(oB,fE)
if(_oz(z,55,e,s,gg)){fE.wxVkey=1
var oPB=_n('view')
_rz(z,oPB,'class',56,e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_mz(z,'view',['bindtap',58,'class',1,'data-idx',2,'data-idx2',3,'data-itemtype',4,'data-moreurl',5,'data-tabrankname',6],[],eTB,tSB,gg)
var oXB=_n('view')
_rz(z,oXB,'class',65,eTB,tSB,gg)
var h1B=_n('view')
_rz(z,h1B,'class',66,eTB,tSB,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,67,eTB,tSB,gg)){o2B.wxVkey=1
var o4B=_mz(z,'cimage',['class',68,'src',1],[],eTB,tSB,gg)
_(o2B,o4B)
}
var c3B=_v()
_(h1B,c3B)
if(_oz(z,70,eTB,tSB,gg)){c3B.wxVkey=1
}
o2B.wxXCkey=1
o2B.wxXCkey=3
c3B.wxXCkey=1
_(oXB,h1B)
var l5B=_n('cimage')
_rz(z,l5B,'src',71,eTB,tSB,gg)
_(oXB,l5B)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,72,eTB,tSB,gg)){fYB.wxVkey=1
var a6B=_mz(z,'cimage',['class',73,'src',1],[],eTB,tSB,gg)
_(fYB,a6B)
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,75,eTB,tSB,gg)){cZB.wxVkey=1
}
fYB.wxXCkey=1
fYB.wxXCkey=3
cZB.wxXCkey=1
_(xWB,oXB)
_(bUB,xWB)
return bUB
}
lQB.wxXCkey=4
_2z(z,57,aRB,e,s,gg,lQB,'item','index','')
var t7B=_mz(z,'view',['bindtap',76,'class',1,'data-idx',2,'data-idx2',3,'data-itemtype',4,'data-tabrankname',5,'data-url',6],[],e,s,gg)
var e8B=_mz(z,'cimage',['class',83,'src',1],[],e,s,gg)
_(t7B,e8B)
var b9B=_mz(z,'cimage',['class',85,'src',1],[],e,s,gg)
_(t7B,b9B)
_(oPB,t7B)
_(fE,oPB)
}
var cF=_v()
_(oB,cF)
if(_oz(z,87,e,s,gg)){cF.wxVkey=1
var o0B=_mz(z,'cimage',['class',88,'src',1],[],e,s,gg)
_(cF,o0B)
}
var hG=_v()
_(oB,hG)
if(_oz(z,90,e,s,gg)){hG.wxVkey=1
var xAC=_mz(z,'cimage',['class',91,'src',1],[],e,s,gg)
_(hG,xAC)
}
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m11=function(e,s,r,gg){
var z=gz$gwx50_12()
return r
}
e_[x[12]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
d_[x[13]]["localGuide"]=function(e,s,r,gg){
var z=gz$gwx50_13()
var b=x[13]+':localGuide'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/localGuide.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var oH=_v()
_(oD,oH)
var cI=_oz(z,5,e,s,gg)
var oJ=_gd(x[13],cI,e_,d_)
if(oJ){
var lK=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[13],6,22)
}
var fE=_v()
_(xC,fE)
if(_oz(z,6,e,s,gg)){fE.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',7,e,s,gg)
var tM=_mz(z,'cimage',['class',8,'src',1],[],e,s,gg)
_(aL,tM)
var eN=_v()
_(aL,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_mz(z,'view',['bindtap',11,'class',1,'data-idx',2,'data-itemid',3,'data-subtemplatetype',4,'data-url',5],[],xQ,oP,gg)
var hU=_mz(z,'cimage',['src',17,'style',1],[],xQ,oP,gg)
_(cT,hU)
_(oR,cT)
return oR
}
eN.wxXCkey=4
_2z(z,10,bO,e,s,gg,eN,'item','index','')
var oV=_mz(z,'view',['bindtap',19,'class',1,'data-subtemplatetype',2,'data-url',3],[],e,s,gg)
var cW=_mz(z,'cimage',['class',23,'src',1],[],e,s,gg)
_(oV,cW)
_(aL,oV)
_(fE,aL)
}
var cF=_v()
_(xC,cF)
if(_oz(z,25,e,s,gg)){cF.wxVkey=1
var oX=_v()
_(cF,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_mz(z,'view',['bindtap',27,'class',1,'data-idx',2,'data-itemid',3,'data-subtemplatetype',4,'data-url',5,'key',6,'style',7],[],t1,aZ,gg)
var x5=_n('view')
_rz(z,x5,'class',35,t1,aZ,gg)
var o6=_mz(z,'cimage',['class',36,'src',1],[],t1,aZ,gg)
_(x5,o6)
var f7=_n('view')
_rz(z,f7,'class',38,t1,aZ,gg)
var h9=_v()
_(f7,h9)
var o0=function(oBB,cAB,lCB,gg){
var tEB=_v()
_(lCB,tEB)
if(_oz(z,41,oBB,cAB,gg)){tEB.wxVkey=1
var eFB=_mz(z,'cimage',['class',42,'key',1,'src',2,'style',3],[],oBB,cAB,gg)
_(tEB,eFB)
}
tEB.wxXCkey=1
tEB.wxXCkey=3
return lCB
}
h9.wxXCkey=4
_2z(z,40,o0,t1,aZ,gg,h9,'portrait','index','')
var c8=_v()
_(f7,c8)
if(_oz(z,46,t1,aZ,gg)){c8.wxVkey=1
}
c8.wxXCkey=1
_(x5,f7)
_(o4,x5)
_(e2,o4)
return e2
}
oX.wxXCkey=4
_2z(z,26,lY,e,s,gg,oX,'item','index','')
}
var hG=_v()
_(xC,hG)
if(_oz(z,47,e,s,gg)){hG.wxVkey=1
var bGB=_mz(z,'scroll-view',['class',48,'scrollX',1],[],e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,50,e,s,gg)){oHB.wxVkey=1
var xIB=_mz(z,'view',['bindtap',51,'class',1,'data-jumpUrl',2,'data-subtemplatetype',3],[],e,s,gg)
var oJB=_n('view')
_rz(z,oJB,'class',55,e,s,gg)
var fKB=_mz(z,'cimage',['class',56,'src',1],[],e,s,gg)
_(oJB,fKB)
var cLB=_mz(z,'cimage',['class',58,'src',1],[],e,s,gg)
_(oJB,cLB)
var hMB=_mz(z,'cimage',['class',60,'src',1],[],e,s,gg)
_(oJB,hMB)
_(xIB,oJB)
_(oHB,xIB)
}
var oNB=_v()
_(bGB,oNB)
var cOB=function(lQB,oPB,aRB,gg){
var eTB=_v()
_(aRB,eTB)
if(_oz(z,63,lQB,oPB,gg)){eTB.wxVkey=1
var bUB=_n('view')
_rz(z,bUB,'class',64,lQB,oPB,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,65,lQB,oPB,gg)){oVB.wxVkey=1
var oXB=_mz(z,'cimage',['class',66,'src',1],[],lQB,oPB,gg)
_(oVB,oXB)
}
var xWB=_v()
_(bUB,xWB)
if(_oz(z,68,lQB,oPB,gg)){xWB.wxVkey=1
var fYB=_mz(z,'cimage',['class',69,'src',1],[],lQB,oPB,gg)
_(xWB,fYB)
}
oVB.wxXCkey=1
oVB.wxXCkey=3
xWB.wxXCkey=1
xWB.wxXCkey=3
_(eTB,bUB)
}
eTB.wxXCkey=1
eTB.wxXCkey=3
return aRB
}
oNB.wxXCkey=4
_2z(z,62,cOB,e,s,gg,oNB,'item','index','')
oHB.wxXCkey=1
oHB.wxXCkey=3
_(hG,bGB)
}
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m12=function(e,s,r,gg){
var z=gz$gwx50_13()
var oP=e_[x[13]].i
_ai(oP,x[2],e_,x[13],1,1)
oP.pop()
return r
}
e_[x[13]]={f:m12,j:[],i:[],ti:[x[2]],ic:[]}
d_[x[14]]={}
d_[x[14]]["playLiveEatListComponent"]=function(e,s,r,gg){
var z=gz$gwx50_14()
var b=x[14]+':playLiveEatListComponent'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/playLiveEatListComponent.wxml"],"",1)
if(p_[b]){_wl(b,x[14]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_mz(z,'view',['bindtap',5,'class',1,'data-_data',2,'data-idx',3,'data-itemtype',4],[],oH,hG,gg)
var tM=_mz(z,'cimage',['class',10,'src',1,'style',2],[],oH,hG,gg)
_(lK,tM)
var aL=_v()
_(lK,aL)
if(_oz(z,13,oH,hG,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
_(cI,lK)
return cI
}
fE.wxXCkey=4
_2z(z,4,cF,e,s,gg,fE,'item','index','')
var oD=_v()
_(xC,oD)
if(_oz(z,14,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
var eN=_n('view')
_rz(z,eN,'class',15,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,16,e,s,gg)){bO.wxVkey=1
var xQ=_mz(z,'cimage',['class',17,'src',1],[],e,s,gg)
_(bO,xQ)
}
var oR=_v()
_(eN,oR)
var fS=function(hU,cT,oV,gg){
var oX=_mz(z,'view',['bindtap',20,'class',1,'data-appurl',2,'data-h5url',3],[],hU,cT,gg)
var lY=_mz(z,'view',['class',24,'style',1],[],hU,cT,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,26,hU,cT,gg)){aZ.wxVkey=1
var e2=_v()
_(aZ,e2)
if(_oz(z,27,hU,cT,gg)){e2.wxVkey=1
var b3=_n('cimage')
_rz(z,b3,'src',28,hU,cT,gg)
_(e2,b3)
}
e2.wxXCkey=1
e2.wxXCkey=3
}
var t1=_v()
_(lY,t1)
if(_oz(z,29,hU,cT,gg)){t1.wxVkey=1
}
aZ.wxXCkey=1
aZ.wxXCkey=3
t1.wxXCkey=1
_(oX,lY)
var o4=_n('view')
_rz(z,o4,'class',30,hU,cT,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,31,hU,cT,gg)){x5.wxVkey=1
}
var h9=_n('view')
_rz(z,h9,'class',32,hU,cT,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,33,hU,cT,gg)){o0.wxVkey=1
var aDB=_mz(z,'cimage',['class',34,'src',1],[],hU,cT,gg)
_(o0,aDB)
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,36,hU,cT,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(h9,oBB)
if(_oz(z,37,hU,cT,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(h9,lCB)
if(_oz(z,38,hU,cT,gg)){lCB.wxVkey=1
}
o0.wxXCkey=1
o0.wxXCkey=3
cAB.wxXCkey=1
oBB.wxXCkey=1
lCB.wxXCkey=1
_(o4,h9)
var tEB=_n('view')
_rz(z,tEB,'class',39,hU,cT,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,40,hU,cT,gg)){eFB.wxVkey=1
var xIB=_mz(z,'view',['catchtap',41,'class',1,'data-h5url',2,'hoverStopPropagation',3,'style',4],[],hU,cT,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,46,hU,cT,gg)){oJB.wxVkey=1
var cLB=_mz(z,'cimage',['class',47,'src',1],[],hU,cT,gg)
_(oJB,cLB)
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,49,hU,cT,gg)){fKB.wxVkey=1
var hMB=_mz(z,'cimage',['class',50,'src',1],[],hU,cT,gg)
_(fKB,hMB)
}
oJB.wxXCkey=1
oJB.wxXCkey=3
fKB.wxXCkey=1
fKB.wxXCkey=3
_(eFB,xIB)
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,52,hU,cT,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(tEB,oHB)
if(_oz(z,53,hU,cT,gg)){oHB.wxVkey=1
}
eFB.wxXCkey=1
eFB.wxXCkey=3
bGB.wxXCkey=1
oHB.wxXCkey=1
_(o4,tEB)
var o6=_v()
_(o4,o6)
if(_oz(z,54,hU,cT,gg)){o6.wxVkey=1
var oNB=_v()
_(o6,oNB)
if(_oz(z,55,hU,cT,gg)){oNB.wxVkey=1
var cOB=_n('view')
_rz(z,cOB,'class',56,hU,cT,gg)
var oPB=_mz(z,'cimage',['class',57,'src',1],[],hU,cT,gg)
_(cOB,oPB)
var lQB=_mz(z,'cimage',['class',59,'src',1],[],hU,cT,gg)
_(cOB,lQB)
_(oNB,cOB)
}
oNB.wxXCkey=1
oNB.wxXCkey=3
}
var f7=_v()
_(o4,f7)
if(_oz(z,61,hU,cT,gg)){f7.wxVkey=1
}
var c8=_v()
_(o4,c8)
if(_oz(z,62,hU,cT,gg)){c8.wxVkey=1
var aRB=_v()
_(c8,aRB)
if(_oz(z,63,hU,cT,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
}
x5.wxXCkey=1
o6.wxXCkey=1
o6.wxXCkey=3
f7.wxXCkey=1
c8.wxXCkey=1
_(oX,o4)
_(oV,oX)
return oV
}
oR.wxXCkey=4
_2z(z,19,fS,e,s,gg,oR,'item','index','')
var oP=_v()
_(eN,oP)
if(_oz(z,64,e,s,gg)){oP.wxVkey=1
}
bO.wxXCkey=1
bO.wxXCkey=3
oP.wxXCkey=1
_(oB,eN)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m13=function(e,s,r,gg){
var z=gz$gwx50_14()
return r
}
e_[x[14]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
d_[x[15]]["commonTitle"]=function(e,s,r,gg){
var z=gz$gwx50_15()
var b=x[15]+':commonTitle'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/template/commonTitle.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'view',['bindtap',3,'class',1,'data-moreurl',2],[],e,s,gg)
var cF=_mz(z,'cimage',['class',6,'src',1],[],e,s,gg)
_(fE,cF)
_(xC,fE)
}
var oD=_v()
_(oB,oD)
if(_oz(z,8,e,s,gg)){oD.wxVkey=1
var hG=_mz(z,'cimage',['src',9,'style',1],[],e,s,gg)
_(oD,hG)
}
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
oD.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m14=function(e,s,r,gg){
var z=gz$gwx50_15()
return r
}
e_[x[15]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
d_[x[16]]["waterfall"]=function(e,s,r,gg){
var z=gz$gwx50_16()
var b=x[16]+':waterfall'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/destinationpage/common/desTemplate/waterfall/waterfall.wxml"],"",1)
if(p_[b]){_wl(b,x[16]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'view',['bindtap',4,'class',1,'data-id',2,'data-index',3,'data-type',4],[],cF,fE,gg)
var oJ=_n('view')
_rz(z,oJ,'class',9,cF,fE,gg)
var aL=_mz(z,'cimage',['class',10,'lazyLoad',1,'mode',2,'src',3,'style',4],[],cF,fE,gg)
_(oJ,aL)
var lK=_v()
_(oJ,lK)
if(_oz(z,15,cF,fE,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
_(cI,oJ)
var tM=_n('view')
_rz(z,tM,'class',16,cF,fE,gg)
var eN=_n('cemoji-converter')
_rz(z,eN,'inputObj',17,cF,fE,gg)
_(tM,eN)
var bO=_n('view')
_rz(z,bO,'class',18,cF,fE,gg)
var oP=_n('view')
_rz(z,oP,'class',19,cF,fE,gg)
var oR=_mz(z,'cimage',['class',20,'src',1],[],cF,fE,gg)
_(oP,oR)
var xQ=_v()
_(oP,xQ)
if(_oz(z,22,cF,fE,gg)){xQ.wxVkey=1
var fS=_mz(z,'cimage',['class',23,'src',1],[],cF,fE,gg)
_(xQ,fS)
}
xQ.wxXCkey=1
xQ.wxXCkey=3
_(bO,oP)
var cT=_mz(z,'view',['catchtap',25,'class',1,'data-articleid',2,'data-ispraise',3,'data-position',4,'data-type',5],[],cF,fE,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,31,cF,fE,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
if(_oz(z,32,cF,fE,gg)){oV.wxVkey=1
}
else{oV.wxVkey=2
var cW=_mz(z,'cimage',['class',33,'src',1],[],cF,fE,gg)
_(oV,cW)
}
oV.wxXCkey=1
oV.wxXCkey=3
}
else{hU.wxVkey=2
var oX=_mz(z,'cimage',['class',35,'src',1],[],cF,fE,gg)
_(hU,oX)
}
hU.wxXCkey=1
hU.wxXCkey=3
hU.wxXCkey=3
_(bO,cT)
_(tM,bO)
_(cI,tM)
_(hG,cI)
return hG
}
xC.wxXCkey=4
_2z(z,2,oD,e,s,gg,xC,'item','index','left{{index}}')
var lY=_v()
_(oB,lY)
var aZ=function(e2,t1,b3,gg){
var x5=_v()
_(b3,x5)
if(_oz(z,39,e2,t1,gg)){x5.wxVkey=1
var o6=_mz(z,'ad-sdk',['bindgetExtensionAdData',40,'height',1,'impId',2,'width',3],[],e2,t1,gg)
_(x5,o6)
}
var f7=_mz(z,'view',['bindtap',44,'class',1,'data-id',2,'data-index',3,'data-type',4],[],e2,t1,gg)
var c8=_n('view')
_rz(z,c8,'class',49,e2,t1,gg)
var o0=_mz(z,'cimage',['class',50,'lazyLoad',1,'mode',2,'src',3,'style',4],[],e2,t1,gg)
_(c8,o0)
var h9=_v()
_(c8,h9)
if(_oz(z,55,e2,t1,gg)){h9.wxVkey=1
}
h9.wxXCkey=1
_(f7,c8)
var cAB=_n('view')
_rz(z,cAB,'class',56,e2,t1,gg)
var oBB=_n('cemoji-converter')
_rz(z,oBB,'inputObj',57,e2,t1,gg)
_(cAB,oBB)
var lCB=_n('view')
_rz(z,lCB,'class',58,e2,t1,gg)
var aDB=_n('view')
_rz(z,aDB,'class',59,e2,t1,gg)
var eFB=_mz(z,'cimage',['class',60,'src',1],[],e2,t1,gg)
_(aDB,eFB)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,62,e2,t1,gg)){tEB.wxVkey=1
var bGB=_mz(z,'cimage',['class',63,'src',1],[],e2,t1,gg)
_(tEB,bGB)
}
tEB.wxXCkey=1
tEB.wxXCkey=3
_(lCB,aDB)
var oHB=_mz(z,'view',['catchtap',65,'class',1,'data-articleid',2,'data-ispraise',3,'data-position',4,'data-type',5],[],e2,t1,gg)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,71,e2,t1,gg)){xIB.wxVkey=1
var oJB=_v()
_(xIB,oJB)
if(_oz(z,72,e2,t1,gg)){oJB.wxVkey=1
}
else{oJB.wxVkey=2
var fKB=_mz(z,'cimage',['class',73,'src',1],[],e2,t1,gg)
_(oJB,fKB)
}
oJB.wxXCkey=1
oJB.wxXCkey=3
}
else{xIB.wxVkey=2
var cLB=_mz(z,'cimage',['class',75,'src',1],[],e2,t1,gg)
_(xIB,cLB)
}
xIB.wxXCkey=1
xIB.wxXCkey=3
xIB.wxXCkey=3
_(lCB,oHB)
_(cAB,lCB)
_(f7,cAB)
_(b3,f7)
x5.wxXCkey=1
x5.wxXCkey=3
return b3
}
lY.wxXCkey=4
_2z(z,37,aZ,e,s,gg,lY,'item','index','right{{index}}')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m15=function(e,s,r,gg){
var z=gz$gwx50_16()
return r
}
e_[x[16]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
d_[x[17]]["searchAlphabetBar"]=function(e,s,r,gg){
var z=gz$gwx50_17()
var b=x[17]+':searchAlphabetBar'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/place/searchcity/template/searchAlphabetBar.wxml"],"",1)
if(p_[b]){_wl(b,x[17]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m16=function(e,s,r,gg){
var z=gz$gwx50_17()
return r
}
e_[x[17]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
d_[x[18]]["searchCityList"]=function(e,s,r,gg){
var z=gz$gwx50_18()
var b=x[18]+':searchCityList'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/place/searchcity/template/searchCityList.wxml"],"",1)
if(p_[b]){_wl(b,x[18]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_mz(z,'view',['bindtap',6,'class',1,'data-citydata',2],[],aL,lK,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,9,aL,lK,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
_(tM,bO)
return tM
}
cI.wxXCkey=2
_2z(z,4,oJ,cF,fE,gg,cI,'item','index','{{key}}')
return hG
}
xC.wxXCkey=2
_2z(z,2,oD,e,s,gg,xC,'item','index','{{key}}')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m17=function(e,s,r,gg){
var z=gz$gwx50_18()
return r
}
e_[x[18]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
d_[x[19]]["searchHotList"]=function(e,s,r,gg){
var z=gz$gwx50_19()
var b=x[19]+':searchHotList'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/place/searchcity/template/searchHotList.wxml"],"",1)
if(p_[b]){_wl(b,x[19]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m18=function(e,s,r,gg){
var z=gz$gwx50_19()
var cW=_v()
_(r,cW)
if(_oz(z,0,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
return r
}
e_[x[19]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
d_[x[20]]["searchInput"]=function(e,s,r,gg){
var z=gz$gwx50_20()
var b=x[20]+':searchInput'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/place/searchcity/template/searchInput.wxml"],"",1)
if(p_[b]){_wl(b,x[20]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m19=function(e,s,r,gg){
var z=gz$gwx50_20()
return r
}
e_[x[20]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
d_[x[21]]["searchResult"]=function(e,s,r,gg){
var z=gz$gwx50_21()
var b=x[21]+':searchResult'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/place/searchcity/template/searchResult.wxml"],"",1)
if(p_[b]){_wl(b,x[21]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'scroll-view',['scrollY',-1,'class',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_n('view')
var tM=_v()
_(lK,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_v()
_(xQ,fS)
if(_oz(z,10,oP,bO,gg)){fS.wxVkey=1
var cT=_mz(z,'view',['bindtap',11,'class',1,'data-cityname',2,'data-districtid',3],[],oP,bO,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,15,oP,bO,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
_(fS,cT)
}
fS.wxXCkey=1
return xQ
}
tM.wxXCkey=2
_2z(z,9,eN,oH,hG,gg,tM,'tagItem','tagIndex','')
var aL=_v()
_(lK,aL)
if(_oz(z,16,oH,hG,gg)){aL.wxVkey=1
var oV=_mz(z,'view',['bindtap',17,'class',1,'data-index',2],[],oH,hG,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,20,oH,hG,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,21,oH,hG,gg)){oX.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
_(aL,oV)
}
aL.wxXCkey=1
_(cI,lK)
return cI
}
fE.wxXCkey=2
_2z(z,5,cF,e,s,gg,fE,'item','index','{{key}}')
oD.wxXCkey=1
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
var m20=function(e,s,r,gg){
var z=gz$gwx50_21()
return r
}
e_[x[21]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
d_[x[22]]["searchTab"]=function(e,s,r,gg){
var z=gz$gwx50_22()
var b=x[22]+':searchTab'
r.wxVkey=b
gg.f=$gdc(f_["./pages/you/place/searchcity/template/searchTab.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m21=function(e,s,r,gg){
var z=gz$gwx50_22()
return r
}
e_[x[22]]={f:m21,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/compassGuideV2Component.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/compassGuideV2Component.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/compassGuideV2Component.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/compassGuideV2Component.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationAsk.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/destinationAsk.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationAsk.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/destinationAsk.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationBanner.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/destinationBanner.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationBanner.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/destinationBanner.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationGowhere.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/destinationGowhere.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationGowhere.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/destinationGowhere.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationHotel.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/destinationHotel.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationHotel.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/destinationHotel.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationRoute.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/destinationRoute.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationRoute.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/destinationRoute.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationSpecialFoods.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/destinationSpecialFoods.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationSpecialFoods.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/destinationSpecialFoods.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationSquare.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/destinationSquare.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationSquare.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/destinationSquare.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationStrategyBook.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/destinationStrategyBook.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationStrategyBook.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/destinationStrategyBook.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationTheme.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/destinationTheme.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationTheme.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/destinationTheme.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationTrainTicket.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/destinationTrainTicket.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/destinationTrainTicket.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/destinationTrainTicket.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/listCompilation.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/listCompilation.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/listCompilation.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/listCompilation.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/localGuide.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/localGuide.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/localGuide.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/localGuide.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/playLiveEatListComponent.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/playLiveEatListComponent.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/playLiveEatListComponent.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/playLiveEatListComponent.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/template/commonTitle.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/template/commonTitle.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/template/commonTitle.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/template/commonTitle.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/common/desTemplate/waterfall/waterfall.wxml'] = [$gwx50, './pages/you/destinationpage/common/desTemplate/waterfall/waterfall.wxml'];else __wxAppCode__['pages/you/destinationpage/common/desTemplate/waterfall/waterfall.wxml'] = $gwx50( './pages/you/destinationpage/common/desTemplate/waterfall/waterfall.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/place/searchcity/template/searchAlphabetBar.wxml'] = [$gwx50, './pages/you/place/searchcity/template/searchAlphabetBar.wxml'];else __wxAppCode__['pages/you/place/searchcity/template/searchAlphabetBar.wxml'] = $gwx50( './pages/you/place/searchcity/template/searchAlphabetBar.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/place/searchcity/template/searchCityList.wxml'] = [$gwx50, './pages/you/place/searchcity/template/searchCityList.wxml'];else __wxAppCode__['pages/you/place/searchcity/template/searchCityList.wxml'] = $gwx50( './pages/you/place/searchcity/template/searchCityList.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/place/searchcity/template/searchHotList.wxml'] = [$gwx50, './pages/you/place/searchcity/template/searchHotList.wxml'];else __wxAppCode__['pages/you/place/searchcity/template/searchHotList.wxml'] = $gwx50( './pages/you/place/searchcity/template/searchHotList.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/place/searchcity/template/searchInput.wxml'] = [$gwx50, './pages/you/place/searchcity/template/searchInput.wxml'];else __wxAppCode__['pages/you/place/searchcity/template/searchInput.wxml'] = $gwx50( './pages/you/place/searchcity/template/searchInput.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/place/searchcity/template/searchResult.wxml'] = [$gwx50, './pages/you/place/searchcity/template/searchResult.wxml'];else __wxAppCode__['pages/you/place/searchcity/template/searchResult.wxml'] = $gwx50( './pages/you/place/searchcity/template/searchResult.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/place/searchcity/template/searchTab.wxml'] = [$gwx50, './pages/you/place/searchcity/template/searchTab.wxml'];else __wxAppCode__['pages/you/place/searchcity/template/searchTab.wxml'] = $gwx50( './pages/you/place/searchcity/template/searchTab.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/you/activity/addTrafficActivity/service/alarm.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=function(t,o,e){wx.j("Xfq"),this.time=t/1e3,this.countFunc=o,this.endFunc=e,this.flag="t"+Date.parse(new Date)};t.prototype.start=function(){wx.j("oiU");var t=this;t.flag=setInterval((function(){var o,e,a,r;(wx.j("Zq0"),t.time<0)?(clearInterval(t.flag),t.endFunc()):(e=24*(a=Math.floor(t.time/60/60/24))+Math.floor(t.time/60/60%24)<10?"0"+(24*a+Math.floor(t.time/60/60%24)):24*a+Math.floor(t.time/60/60%24),o=Math.floor(t.time/60%60)<10?"0"+Math.floor(t.time/60%60):Math.floor(t.time/60%60),r=Math.floor(t.time%60)<10?"0"+Math.floor(t.time%60):Math.floor(t.time%60),t.countFunc(e,o,r,a),t.time--)}),1e3)},t.prototype.stop=function(){wx.j("OFV");clearInterval(this.flag),console.log("======clearInterval===========")},module.exports=t;
},{isPage:false,isComponent:false,currentFile:'pages/you/activity/addTrafficActivity/service/alarm.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/you/activity/addTrafficActivity/service/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../../../../cwx/cwx");function t(t){var s=t.url,o=t.data,i=t.success,e=t.fail,a=t.complete;wx.j("Hra"),n.cwx.request({url:s,data:o,success:function(n){wx.j("31u"),i(n)},fail:function(n){wx.j("xjQ"),e&&e(n)},complete:function(){wx.j("Dxz"),a&&a()}})}module.exports={contentFissionSaveUserInfo:function(n){var s=n.data,o=n.cb,i=void 0===o?function(){}:o;wx.j("Q8R"),t({url:"/restapi/soa2/16225/contentFissionSaveUserInfo",data:s,success:i})},getDetailInfo:function(n){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){};wx.j("oxh"),t({url:"/restapi/soa2/16225/json/getContentFissionCashIndex",data:n,success:function(n){return s(n.data)}})},contentFissionAssistEntrance:function(n){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){};wx.j("vlH"),t({url:"/restapi/soa2/16225/json/contentFissionAssistEntrance",data:n,success:function(n){return s(n.data)}})},contentFissionAssist:function(n){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){};wx.j("dBO"),t({url:"/restapi/soa2/16225/json/contentFissionAssist",data:n,success:function(n){return s(n.data)}})},contentFissionReceiveAward:function(n){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){};wx.j("plj"),t({url:"/restapi/soa2/16225/json/contentFissionReceiveAward",data:n,success:function(n){return s(n.data)}})},contentFissionInvite:function(n){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){};wx.j("Pvu"),t({url:"/restapi/soa2/16225/json/contentFissionInvite",data:n,success:function(n){return s(n.data)}})},contentFissionGenerateReport:function(n){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){};wx.j("85R"),t({url:"/restapi/soa2/16225/json/contentFissionGenerateReport",data:n,success:function(n){return s(n.data)}})},getContentFissionCashDialogInfo:function(n){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){};wx.j("nYI"),t({url:"/restapi/soa2/16225/json/getContentFissionCashDialogInfo",data:n,success:function(n){return s(n.data)}})},qyGetGroupEntryQrCodeWithUid:function(n){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){};wx.j("iig"),t({url:"/restapi/soa2/13218/json/qyGetGroupEntryQrCodeWithUid",data:n,success:function(n){return s(n.data)}})}};
},{isPage:false,isComponent:false,currentFile:'pages/you/activity/addTrafficActivity/service/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/you/common/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js");module.exports={API_HOST:"https://m.ctrip.com",DEBUG:!0,ISLOCAL:!1,isIphoneX:function(){return wx.j("FMI"),console.log("commonJS ---isIphoneX---"),console.log(e.cwx.util.systemInfo),!!e.cwx.util.systemInfo.model.match("iPhone X")},checkResponseAck:function(o,t,s){wx.j("hSn");var n=!1;return o&&200==o.statusCode&&o.data&&o.data.ResponseStatus&&"success"===o.data.ResponseStatus.Ack.toLowerCase()?n=!0:o&&o.data&&o.data.ResponseStatus&&"failure"===o.data.ResponseStatus.Ack.toLowerCase()&&"MobileRequestFilterException"==o.data.ResponseStatus.Errors[0].ErrorCode&&(s=!1,e.cwx.user.logout((function(o){wx.j("I70"),e.cwx.user.login({callback:function(e){if(wx.j("RW8"),console.log("isLogin",e),e&&0==e.ReturnCode)return t&&t()}})}))),null==s&&(s=!1),!n&&s&&wx.showToast({title:"请求异常，请重试~",icon:"none"}),n}};
},{isPage:false,isComponent:false,currentFile:'pages/you/common/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/you/destinationpage/service/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../cwx/cwx.js");module.exports={getRankingModule:function(a,t){wx.j("1oT"),e.cwx.request({url:"/restapi/soa2/13342/json/getRankingModule",data:a,success:function(e){wx.j("7aI"),t(e)},fail:function(e){wx.j("SlG"),t(e)}})},getRankingModuleDetail:function(a,t){wx.j("0eX"),e.cwx.request({url:"/restapi/soa2/17916/json/invokeOnDemand",data:a,success:function(e){wx.j("c3j"),t(e)},fail:function(e){wx.j("MXN"),t(e)}})},relatedRecommend:function(a,t){wx.j("jYD"),e.cwx.request({url:"/restapi/soa2/16189/json/searchTripShootListForHomePageV2",data:{districtId:a.districtId,groupChannelCode:a.groupChannelCode,imageCutType:1,locatedDistrictId:a.locatedDistrictId,lat:a.lat,lon:a.lon,type:a.type,includeCardTypes:[1],pagePara:{pageIndex:a.pagePara.pageIndex,pageSize:a.pagePara.pageSize,sortDirection:a.pagePara.sortDirection,sortType:a.pagePara.sortType}},success:function(e){wx.j("fSz"),t(e)},fail:function(e){wx.j("JOL"),t(e)}})}};
},{isPage:false,isComponent:false,currentFile:'pages/you/destinationpage/service/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/you/place/service/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../cwx/cwx.js");function i(i,t,a){wx.j("6vZ"),e.cwx.request({url:"/restapi/soa2/13342/json/getStaticDistrictCategoryList",data:i,success:function(e){wx.j("cqi"),console.log("getStaticDistrictCategoryList请求参数：",i),console.log("getStaticDistrictCategoryList返回值：",e);var c={},r={};if(a)var m=e.data.districtCategoryInChina,y=e.data.hotDistrictInChina;else m=e.data.districtCategoryOverSea,y=e.data.hotDistrictOverSea;var h=[{alpha:"Hot"}];(m||[]).forEach((function(e){wx.j("CEz");var i={};i.alpha=e.categoryName,h.push(i)})),r.alphaList=h;var o=[];(m||[]).forEach((function(e){wx.j("uJ9");var i={};i.categoryName=e.categoryName;var t=[];(e.indexes||[]).forEach((function(e){wx.j("6fp");var i={};i.cityID=e.districtId,i.cityName=e.districtName,i.isHot=e.isHot,i.isOverSea=e.isOverSea,i.parentName=e.parentName,i.url=e.url,i.h5Url=e.h5Url,i.cityEname=e.districtEname,t.push(i)})),i.categoryList=t,o.push(i)})),r.cityMainList=o;var s=[];(y||[]).forEach((function(e){wx.j("9Rz");var i={cityEname:""};i.cityID=e.districtId,i.cityName=e.districtName,i.h5Url=e.h5Url,i.isCurrent=e.isCurrent,i.isOverSea=e.isOverSea,i.marketTag=e.marketTag,i.url=e.url,s.push(i)})),r.hotCities=s,c.data=r,t(c)},fail:function(e){wx.j("4M7"),t(e)}})}module.exports={getInLandCityList:function(t,a){wx.j("Ie6"),e.__global.mock?a(Mock.mock({data:{hotCities:[{cityName:"上海",url:"/pages/home/homepage"},{cityName:"上海迪士尼旅游度假区",url:"/pages/home/homepage"},{cityName:"北京",url:"/pages/home/homepage"},{cityName:"北京",url:"/pages/home/homepage"},{cityName:"北京",url:"/pages/home/homepage"},{cityName:"北京",url:"/pages/home/homepage"},{cityName:"北京",url:"/pages/home/homepage"},{cityName:"北京",url:"/pages/home/homepage"}],cityMainList:[{alpha:"A",cityList:[{cityName:"阿坝",cityProvince:"四川",cityOtherName:"sichuan"},{cityName:"阿尔山",cityProvince:"兴安盟",cityOtherName:"sichuan"},{cityName:"阿拉善盟",cityProvince:"内蒙古",cityOtherName:"sichuan"},{cityName:"阿勒泰",cityProvince:"新疆",cityOtherName:"sichuan"},{cityName:"阿里",cityProvince:"西藏",cityOtherName:"sichuan"}]},{alpha:"B",cityList:[{cityName:"阿坝",cityProvince:"四川",cityOtherName:"sichuan"},{cityName:"阿尔山",cityProvince:"兴安盟",cityOtherName:"sichuan"},{cityName:"阿拉善盟",cityProvince:"内蒙古",cityOtherName:"sichuan"},{cityName:"阿勒泰",cityProvince:"新疆",cityOtherName:"sichuan"},{cityName:"阿里",cityProvince:"西藏",cityOtherName:"sichuan"},{cityName:"阿里",cityProvince:"西藏",cityOtherName:"sichuan"},{cityName:"阿里",cityProvince:"西藏",cityOtherName:"sichuan"}]}]}})):i(t,a,1)},getInterCityList:function(t,a){wx.j("kaF"),e.__global.mock?a(Mock.mock({data:{hotCities:[{cityName:"上海",url:"/pages/home/homepage"},{cityName:"上海迪士尼旅游度假区",url:"/pages/home/homepage"},{cityName:"北京",url:"/pages/home/homepage"},{cityName:"北京",url:"/pages/home/homepage"},{cityName:"北京",url:"/pages/home/homepage"},{cityName:"北京",url:"/pages/home/homepage"},{cityName:"北京",url:"/pages/home/homepage"},{cityName:"北京",url:"/pages/home/homepage"}],cityMainList:[{alpha:"A",cityList:[{cityName:"阿坝",cityProvince:"四川",cityOtherName:"sichuan"},{cityName:"阿尔山",cityProvince:"兴安盟",cityOtherName:"sichuan"},{cityName:"阿拉善盟",cityProvince:"内蒙古",cityOtherName:"sichuan"},{cityName:"阿勒泰",cityProvince:"新疆",cityOtherName:"sichuan"},{cityName:"阿里",cityProvince:"西藏",cityOtherName:"sichuan"}]},{alpha:"B",cityList:[{cityName:"阿坝",cityProvince:"四川",cityOtherName:"sichuan"},{cityName:"阿尔山",cityProvince:"兴安盟",cityOtherName:"sichuan"},{cityName:"阿拉善盟",cityProvince:"内蒙古",cityOtherName:"sichuan"},{cityName:"阿勒泰",cityProvince:"新疆",cityOtherName:"sichuan"},{cityName:"阿里",cityProvince:"西藏",cityOtherName:"sichuan"},{cityName:"阿里",cityProvince:"西藏",cityOtherName:"sichuan"},{cityName:"阿里",cityProvince:"西藏",cityOtherName:"sichuan"}]}]}})):i(t,a,0)},cityListAssemble:i};
},{isPage:false,isComponent:false,currentFile:'pages/you/place/service/request.js'});$gwx50_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_0 || [];
function gz$gwx50_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_0=true;
var x=['./pages/you/active/addTrafficActivity/homePage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/active/addTrafficActivity/homePage.wxml'] = [$gwx50_XC_0, './pages/you/active/addTrafficActivity/homePage.wxml'];else __wxAppCode__['pages/you/active/addTrafficActivity/homePage.wxml'] = $gwx50_XC_0( './pages/you/active/addTrafficActivity/homePage.wxml' );
	;__wxRoute = "pages/you/active/addTrafficActivity/homePage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/you/active/addTrafficActivity/homePage.js";define("pages/you/active/addTrafficActivity/homePage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../../cwx/cwx");i.cwx.config.init(),(0,i.CPage)({onReady:function(){i.cwx.redirectTo({url:"/pages/you/activity/addTrafficActivity/homePage?innersid=260"})}});
},{isPage:true,isComponent:true,currentFile:'pages/you/active/addTrafficActivity/homePage.js'});require("pages/you/active/addTrafficActivity/homePage.js");$gwx50_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_1 || [];
function gz$gwx50_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([3,'onHome'])
Z([[7],[3,'navbarData']])
Z([3,'listenScroll'])
Z([3,'getWaterfallListMore'])
Z([a,[3,'body-container '],[[2,'?:'],[[7],[3,'showAllTasksPop']],[1,'fixed'],[1,'']]])
Z([1,true])
Z([3,'100'])
Z([[7],[3,'toViewDom']])
Z([3,'true'])
Z([3,'addTrafficBody'])
Z([a,[3,'background-image: url(\x27'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'options']],[3,'pageSource']],[1,4]],[1,'https://images3.c-ctrip.com/marketing/2023/02/single_pic/fold-bg.png'],[1,'https://images3.c-ctrip.com/marketing/2023/03/cash/testB_bg_02.png']],[3,'\x27);']])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'rollInfoList']],[3,'length']],[1,0]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'options']],[3,'pageSource']]],[[2,'!='],[[6],[[7],[3,'options']],[3,'pageSource']],[1,4]]]])
Z([[7],[3,'showSaveTips']])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'options']],[3,'pageSource']]],[[2,'!='],[[6],[[7],[3,'options']],[3,'pageSource']],[1,4]]])
Z([3,'topInfo managerB_topInfo'])
Z([3,'getSubscribetrack'])
Z([3,'subscribeBox_B'])
Z([3,'subscribeBox'])
Z([[2,'&&'],[[7],[3,'subscribeId']],[[7],[3,'isLogin']]])
Z([3,'complateSubscribeTask'])
Z([3,'getDingyueList'])
Z([3,'task-dingyue'])
Z([[7],[3,'subscribeId']])
Z([[7],[3,'tempId']])
Z([[2,'&&'],[[7],[3,'taskAssistTempid']],[[7],[3,'isLogin']]])
Z([3,'batchReceiveResult'])
Z([[7],[3,'taskAssistCompid']])
Z([[7],[3,'taskAssistTempid']])
Z([[7],[3,'isLogin']])
Z([3,'toWithdrawalPage'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'userInfo']],[[6],[[7],[3,'userInfo']],[3,'showRedPoint']]],[1,'go_start_buoy'],[1,'go_start_buoy_no']])
Z([[7],[3,'cashBalanceNew']])
Z([[7],[3,'iconTaskChannelCodeOne']])
Z([[7],[3,'iconTaskCompid']])
Z([[7],[3,'iconTaskTempid']])
Z([[7],[3,'iconTaskChannelCodeTwo']])
Z(z[34])
Z(z[35])
Z(z[14])
Z([3,'inviteFriendsBox inviteFriendsBox_B'])
Z([3,'inviteFriendSecLine inviteFriendSecLine_B'])
Z([a,[3,'font-weight: '],[[2,'?:'],[[7],[3,'isAndroid']],[1,'bold'],[1,'normal']]])
Z([[6],[[7],[3,'userInfo']],[3,'finishInviteAmount']])
Z(z[43])
Z([[7],[3,'assistFriendsList']])
Z([3,'index'])
Z([3,'inviteFriendImgOne'])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'headImage']],[1,''],[1,'shareAction']])
Z([a,[3,'inviteFriendCircle inviteFriendCircle_B '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'headImage']],[1,'no_border'],[1,'']]])
Z([3,'4'])
Z([[6],[[7],[3,'item']],[3,'headImage']])
Z([[2,'&&'],[[6],[[7],[3,'userInfo']],[3,'inviteAmountList']],[[2,'>'],[[6],[[6],[[7],[3,'userInfo']],[3,'inviteAmountList']],[3,'length']],[1,0]]])
Z([[2,'!='],[[7],[3,'index']],[1,3]])
Z([[2,'=='],[[7],[3,'index']],[1,3]])
Z([3,'inviteFriendCoupon inviteFriendCoupon_B'])
Z(z[43])
Z([[2,'!'],[[6],[[7],[3,'userInfo']],[3,'finishInviteAmount']]])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'headImage']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isWxAuthed']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'headImage']]]])
Z(z[43])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'userInfo']],[3,'friendAssistTask']],[3,'assistFriends']],[3,'length']],[[6],[[7],[3,'activitySettings']],[3,'assistMaxNum']]])
Z([[2,'=='],[[7],[3,'windControl']],[1,0]])
Z([[2,'!='],[[6],[[6],[[6],[[7],[3,'userInfo']],[3,'friendAssistTask']],[3,'assistFriends']],[3,'length']],[[6],[[7],[3,'activitySettings']],[3,'assistMaxNum']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isWxAuthed']]],[[2,'!='],[[6],[[6],[[6],[[7],[3,'userInfo']],[3,'friendAssistTask']],[3,'assistFriends']],[3,'length']],[[6],[[7],[3,'activitySettings']],[3,'assistMaxNum']]]])
Z([[7],[3,'countdown']])
Z([3,'onMyEvent'])
Z(z[65])
Z([[2,'=='],[[6],[[7],[3,'options']],[3,'pageSource']],[1,4]])
Z(z[45])
Z(z[46])
Z([a,[3,'h-item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'headImage']],[1,'new-border'],[1,'']]])
Z([a,z[11][1],z[51],[3,'\x27)']])
Z(z[58])
Z([[6],[[6],[[7],[3,'userInfo']],[3,'inviteAmountList']],[[7],[3,'index']]])
Z(z[59])
Z(z[29])
Z([a,[3,'task-wrapper task_wrapper_B '],[[2,'?:'],[[7],[3,'isAndroid']],[1,'task_wrapper_B_android'],[1,'task_wrapper_B_ios']]])
Z([3,'noteTask'])
Z([[7],[3,'pageBrowseNoteId']])
Z([3,'browseNote_B'])
Z([3,'browseNote'])
Z([[2,'=='],[[6],[[7],[3,'userInfo']],[3,'taskStatus']],[1,4]])
Z([3,'browseNoteClickTodo'])
Z([3,'getTaskList'])
Z(z[81])
Z(z[79])
Z([[7],[3,'extraData']])
Z(z[6])
Z([3,'taskComp'])
Z([[7],[3,'pageTaskListTempId']])
Z([[2,'&&'],[[7],[3,'showMoreTask']],[[7],[3,'isLogin']]])
Z(z[29])
Z([3,'waterfallBox_B'])
Z([3,'waterfallBox'])
Z([[7],[3,'style']])
Z([[7],[3,'waterfallCallback']])
Z([[7],[3,'class']])
Z([3,'waterfall'])
Z([[7],[3,'ignoreLocation']])
Z([[7],[3,'source']])
Z([[7],[3,'showNoteGesture']])
Z([[7],[3,'showRule']])
Z([[7],[3,'showNotLoginRedEnvelopes']])
Z(z[9])
Z([3,'backgroundPop'])
Z([3,'RedEnvelopesBox loginNewPop'])
Z([[2,'!'],[[7],[3,'isWxAuthed']]])
Z([[7],[3,'showLoginedAssistInfo']])
Z([[7],[3,'showRedEnvelopes']])
Z(z[9])
Z(z[105])
Z([3,'RedEnvelopesBox RedEnvelopesBox2 assistSuccessPop'])
Z([[6],[[7],[3,'userInfo']],[3,'inviterHeadImg']])
Z([[7],[3,'isQwAssistSuccess']])
Z([[6],[[7],[3,'redEnvelopesInfo']],[3,'couponName']])
Z([[7],[3,'showGuestNotePop']])
Z(z[9])
Z(z[105])
Z([3,'RedEnvelopesBox RedEnvelopesBox2 assistSuccessPop notePop'])
Z([[6],[[7],[3,'lookNotesInfo']],[3,'finishTask']])
Z([[2,'!'],[[6],[[7],[3,'lookNotesInfo']],[3,'finishTask']]])
Z(z[121])
Z([[7],[3,'showOwnerNotePop']])
Z(z[9])
Z(z[105])
Z(z[121])
Z([[7],[3,'showRedEnvelopesTips']])
Z([[7],[3,'showNumberIsFull']])
Z([[7],[3,'showBlacklistTips']])
Z([[7],[3,'showSubscribePop']])
Z([[7],[3,'showShareSuccess']])
Z(z[9])
Z(z[105])
Z([3,'buttonList'])
Z([[7],[3,'isSubscription']])
Z([[2,'!'],[[7],[3,'isSubscription']]])
Z([[7],[3,'showSlipVerificationPop']])
Z(z[9])
Z([3,'captcha'])
Z([[7],[3,'settings']])
Z([[7],[3,'showSharePop']])
Z([[7],[3,'showInviteTimelineSuccess']])
Z([[7],[3,'showFavoriteCard']])
Z([[7],[3,'showRetainPop']])
Z([[7],[3,'showPostSuccessPop']])
Z([[7],[3,'showJoinEnterpriseWechatPop']])
Z([[2,'&&'],[[7],[3,'showCommonTaskPop']],[[2,'!'],[[7],[3,'isLogin']]]])
Z(z[29])
Z([[2,'&&'],[[7],[3,'showCommonTaskPop']],[[7],[3,'isLogin']]])
Z([[7],[3,'showAddQwPop']])
Z([[7],[3,'showNotAddQwPop']])
Z([[2,'&&'],[[7],[3,'showShareGuideMain']],[[7],[3,'isLogin']]])
Z([a,[3,'giudeToShareCarcBox threshold '],[[2,'?:'],[[2,'=='],[[7],[3,'guideShareStep']],[1,1]],[1,'center'],[1,'']]])
Z([[2,'=='],[[7],[3,'guideShareStep']],[1,1]])
Z([[2,'!'],[[7],[3,'isLogin']]])
Z(z[29])
Z(z[155])
Z([[2,'||'],[[2,'==='],[[7],[3,'guideShareStep']],[1,2]],[[2,'==='],[[7],[3,'guideShareStep']],[1,3]]])
Z([[2,'==='],[[7],[3,'guideShareStep']],[1,2]])
Z([[2,'||'],[[2,'==='],[[7],[3,'guideShareStep']],[1,3]],[[2,'==='],[[7],[3,'guideShareStep']],[1,4]]])
Z([[2,'==='],[[7],[3,'guideShareStep']],[1,3]])
Z([3,'redCardBox'])
Z(z[45])
Z(z[48])
Z([3,'assistItem'])
Z([3,'2'])
Z([3,'pop'])
Z(z[51])
Z(z[59])
Z(z[107])
Z([[2,'==='],[[7],[3,'guideShareStep']],[1,4]])
Z([[2,'&&'],[[7],[3,'isLogin']],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'guideShareStep']],[1,1]],[[2,'==='],[[7],[3,'guideShareStep']],[1,3]]],[[2,'==='],[[7],[3,'guideShareStep']],[1,4]]]])
Z([[7],[3,'showBtnNote']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_1_1
}
function gz$gwx50_XC_1_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_1_2)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_1_2
__WXML_GLOBAL__.ops_cached.$gwx50_XC_1_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'second']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_1_2);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_1_2
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_1=true;
var x=['./pages/you/activity/addTrafficActivity/homePage.wxml','./pages/you/activity/components/countdown/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_1_1()
var oPB=_mz(z,'nav-bar',['bindback',0,'bindhome',1,'navbarData',1],[],e,s,gg)
_(r,oPB)
var lQB=_mz(z,'scroll-view',['bindscroll',3,'bindscrolltolower',1,'class',2,'enableBackToTop',3,'lowerThreshold',4,'scrollIntoView',5,'scrollY',6],[],e,s,gg)
var aRB=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,12,e,s,gg)){tSB.wxVkey=1
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,13,e,s,gg)){eTB.wxVkey=1
}
var bUB=_v()
_(aRB,bUB)
if(_oz(z,14,e,s,gg)){bUB.wxVkey=1
}
var oVB=_n('view')
_rz(z,oVB,'class',15,e,s,gg)
var h1B=_mz(z,'view',['bindtap',16,'class',1,'id',2],[],e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,19,e,s,gg)){o2B.wxVkey=1
var o4B=_mz(z,'taskList',['bind:completeTask',20,'bind:getTaskList',1,'class',2,'compid',3,'tempid',4],[],e,s,gg)
_(o2B,o4B)
}
var c3B=_v()
_(h1B,c3B)
if(_oz(z,25,e,s,gg)){c3B.wxVkey=1
var l5B=_mz(z,'taskAssist',['bind:batchReceiveResult',26,'compid',1,'tempid',2],[],e,s,gg)
_(c3B,l5B)
}
o2B.wxXCkey=1
o2B.wxXCkey=3
c3B.wxXCkey=1
c3B.wxXCkey=3
_(oVB,h1B)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,29,e,s,gg)){xWB.wxVkey=1
var a6B=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,32,e,s,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
_(xWB,a6B)
}
var e8B=_mz(z,'taskList',['channelCodeStr',33,'compid',1,'tempid',2],[],e,s,gg)
_(oVB,e8B)
var b9B=_mz(z,'taskList',['channelCodeStr',36,'compid',1,'tempid',2],[],e,s,gg)
_(oVB,b9B)
var oXB=_v()
_(oVB,oXB)
if(_oz(z,39,e,s,gg)){oXB.wxVkey=1
var o0B=_n('view')
_rz(z,o0B,'class',40,e,s,gg)
var hEC=_mz(z,'span',['class',41,'style',1],[],e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,43,e,s,gg)){oFC.wxVkey=1
var cGC=_v()
_(oFC,cGC)
if(_oz(z,44,e,s,gg)){cGC.wxVkey=1
}
cGC.wxXCkey=1
}
else{oFC.wxVkey=2
}
oFC.wxXCkey=1
_(o0B,hEC)
var oHC=_v()
_(o0B,oHC)
var lIC=function(tKC,aJC,eLC,gg){
var oNC=_n('view')
_rz(z,oNC,'class',47,tKC,aJC,gg)
var cRC=_mz(z,'view',['bindtap',48,'class',1,'data-site',2],[],tKC,aJC,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,51,tKC,aJC,gg)){hSC.wxVkey=1
}
hSC.wxXCkey=1
_(oNC,cRC)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,52,tKC,aJC,gg)){xOC.wxVkey=1
}
else if(_oz(z,53,tKC,aJC,gg)){xOC.wxVkey=2
}
else if(_oz(z,54,tKC,aJC,gg)){xOC.wxVkey=3
var oTC=_n('view')
_rz(z,oTC,'class',55,tKC,aJC,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,56,tKC,aJC,gg)){cUC.wxVkey=1
}
var oVC=_v()
_(oTC,oVC)
if(_oz(z,57,tKC,aJC,gg)){oVC.wxVkey=1
}
cUC.wxXCkey=1
oVC.wxXCkey=1
_(xOC,oTC)
}
var oPC=_v()
_(oNC,oPC)
if(_oz(z,58,tKC,aJC,gg)){oPC.wxVkey=1
}
var fQC=_v()
_(oNC,fQC)
if(_oz(z,59,tKC,aJC,gg)){fQC.wxVkey=1
}
xOC.wxXCkey=1
oPC.wxXCkey=1
fQC.wxXCkey=1
_(eLC,oNC)
return eLC
}
oHC.wxXCkey=2
_2z(z,45,lIC,e,s,gg,oHC,'item','index','index')
var xAC=_v()
_(o0B,xAC)
if(_oz(z,60,e,s,gg)){xAC.wxVkey=1
var lWC=_v()
_(xAC,lWC)
if(_oz(z,61,e,s,gg)){lWC.wxVkey=1
}
lWC.wxXCkey=1
}
else{xAC.wxVkey=2
var aXC=_v()
_(xAC,aXC)
if(_oz(z,62,e,s,gg)){aXC.wxVkey=1
}
aXC.wxXCkey=1
}
var oBC=_v()
_(o0B,oBC)
if(_oz(z,63,e,s,gg)){oBC.wxVkey=1
}
var fCC=_v()
_(o0B,fCC)
if(_oz(z,64,e,s,gg)){fCC.wxVkey=1
}
var cDC=_v()
_(o0B,cDC)
if(_oz(z,65,e,s,gg)){cDC.wxVkey=1
var tYC=_mz(z,'countdown',['bindmyevent',66,'countdowns',1],[],e,s,gg)
_(cDC,tYC)
}
xAC.wxXCkey=1
oBC.wxXCkey=1
fCC.wxXCkey=1
cDC.wxXCkey=1
cDC.wxXCkey=3
_(oXB,o0B)
}
var fYB=_v()
_(oVB,fYB)
if(_oz(z,68,e,s,gg)){fYB.wxVkey=1
var eZC=_v()
_(fYB,eZC)
var b1C=function(x3C,o2C,o4C,gg){
var c6C=_mz(z,'view',['class',71,'style',1],[],x3C,o2C,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,73,x3C,o2C,gg)){h7C.wxVkey=1
}
var o8C=_v()
_(c6C,o8C)
if(_oz(z,74,x3C,o2C,gg)){o8C.wxVkey=1
}
var c9C=_v()
_(c6C,c9C)
if(_oz(z,75,x3C,o2C,gg)){c9C.wxVkey=1
}
h7C.wxXCkey=1
o8C.wxXCkey=1
c9C.wxXCkey=1
_(o4C,c6C)
return o4C
}
eZC.wxXCkey=2
_2z(z,69,b1C,e,s,gg,eZC,'item','index','index')
}
var cZB=_v()
_(oVB,cZB)
if(_oz(z,76,e,s,gg)){cZB.wxVkey=1
var o0C=_mz(z,'view',['class',77,'id',1],[],e,s,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,79,e,s,gg)){lAD.wxVkey=1
var eDD=_mz(z,'view',['class',80,'id',1],[],e,s,gg)
var bED=_v()
_(eDD,bED)
if(_oz(z,82,e,s,gg)){bED.wxVkey=1
}
var oFD=_mz(z,'taskList',['bind:clickTodo',83,'bind:getTaskList',1,'clazz',2,'compid',3,'extraData',4,'hideUpdateAvatar',5,'id',6,'tempid',7],[],e,s,gg)
_(eDD,oFD)
bED.wxXCkey=1
_(lAD,eDD)
}
var aBD=_v()
_(o0C,aBD)
if(_oz(z,91,e,s,gg)){aBD.wxVkey=1
}
var tCD=_v()
_(o0C,tCD)
if(_oz(z,92,e,s,gg)){tCD.wxVkey=1
}
lAD.wxXCkey=1
lAD.wxXCkey=3
aBD.wxXCkey=1
tCD.wxXCkey=1
_(cZB,o0C)
}
xWB.wxXCkey=1
oXB.wxXCkey=1
oXB.wxXCkey=3
fYB.wxXCkey=1
cZB.wxXCkey=1
cZB.wxXCkey=3
_(aRB,oVB)
var xGD=_mz(z,'view',['class',93,'id',1],[],e,s,gg)
var fID=_mz(z,'waterfall',['cStyle',95,'callback',1,'class',2,'id',3,'ignoreLocation',4,'source',5],[],e,s,gg)
_(xGD,fID)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,101,e,s,gg)){oHD.wxVkey=1
}
oHD.wxXCkey=1
_(aRB,xGD)
tSB.wxXCkey=1
eTB.wxXCkey=1
bUB.wxXCkey=1
_(lQB,aRB)
_(r,lQB)
var b3=_v()
_(r,b3)
if(_oz(z,102,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(r,o4)
if(_oz(z,103,e,s,gg)){o4.wxVkey=1
var cJD=_mz(z,'view',['catchtouchmove',104,'class',1],[],e,s,gg)
var hKD=_n('view')
_rz(z,hKD,'class',106,e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,107,e,s,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(hKD,cMD)
if(_oz(z,108,e,s,gg)){cMD.wxVkey=1
}
oLD.wxXCkey=1
cMD.wxXCkey=1
_(cJD,hKD)
_(o4,cJD)
}
var x5=_v()
_(r,x5)
if(_oz(z,109,e,s,gg)){x5.wxVkey=1
var oND=_mz(z,'view',['catchtouchmove',110,'class',1],[],e,s,gg)
var lOD=_n('view')
_rz(z,lOD,'class',112,e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,113,e,s,gg)){aPD.wxVkey=1
}
var tQD=_v()
_(lOD,tQD)
if(_oz(z,114,e,s,gg)){tQD.wxVkey=1
}
var eRD=_v()
_(lOD,eRD)
if(_oz(z,115,e,s,gg)){eRD.wxVkey=1
}
aPD.wxXCkey=1
tQD.wxXCkey=1
eRD.wxXCkey=1
_(oND,lOD)
_(x5,oND)
}
var o6=_v()
_(r,o6)
if(_oz(z,116,e,s,gg)){o6.wxVkey=1
var bSD=_mz(z,'view',['catchtouchmove',117,'class',1],[],e,s,gg)
var oTD=_n('view')
_rz(z,oTD,'class',119,e,s,gg)
var xUD=_v()
_(oTD,xUD)
if(_oz(z,120,e,s,gg)){xUD.wxVkey=1
}
var oVD=_v()
_(oTD,oVD)
if(_oz(z,121,e,s,gg)){oVD.wxVkey=1
}
var fWD=_v()
_(oTD,fWD)
if(_oz(z,122,e,s,gg)){fWD.wxVkey=1
}
xUD.wxXCkey=1
oVD.wxXCkey=1
fWD.wxXCkey=1
_(bSD,oTD)
_(o6,bSD)
}
var f7=_v()
_(r,f7)
if(_oz(z,123,e,s,gg)){f7.wxVkey=1
var cXD=_mz(z,'view',['catchtouchmove',124,'class',1],[],e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,126,e,s,gg)){hYD.wxVkey=1
}
hYD.wxXCkey=1
_(f7,cXD)
}
var c8=_v()
_(r,c8)
if(_oz(z,127,e,s,gg)){c8.wxVkey=1
}
var h9=_v()
_(r,h9)
if(_oz(z,128,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(r,o0)
if(_oz(z,129,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(r,cAB)
if(_oz(z,130,e,s,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(r,oBB)
if(_oz(z,131,e,s,gg)){oBB.wxVkey=1
var oZD=_mz(z,'view',['catchtouchmove',132,'class',1],[],e,s,gg)
var c1D=_n('view')
_rz(z,c1D,'class',134,e,s,gg)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,135,e,s,gg)){o2D.wxVkey=1
}
var l3D=_v()
_(c1D,l3D)
if(_oz(z,136,e,s,gg)){l3D.wxVkey=1
}
o2D.wxXCkey=1
l3D.wxXCkey=1
_(oZD,c1D)
_(oBB,oZD)
}
var lCB=_v()
_(r,lCB)
if(_oz(z,137,e,s,gg)){lCB.wxVkey=1
var a4D=_n('view')
_rz(z,a4D,'catchtouchmove',138,e,s,gg)
var t5D=_mz(z,'captcha',['id',139,'settings',1],[],e,s,gg)
_(a4D,t5D)
_(lCB,a4D)
}
var aDB=_v()
_(r,aDB)
if(_oz(z,141,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(r,tEB)
if(_oz(z,142,e,s,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(r,eFB)
if(_oz(z,143,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(r,bGB)
if(_oz(z,144,e,s,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(r,oHB)
if(_oz(z,145,e,s,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(r,xIB)
if(_oz(z,146,e,s,gg)){xIB.wxVkey=1
}
var oJB=_v()
_(r,oJB)
if(_oz(z,147,e,s,gg)){oJB.wxVkey=1
var e6D=_v()
_(oJB,e6D)
if(_oz(z,148,e,s,gg)){e6D.wxVkey=1
}
e6D.wxXCkey=1
}
var fKB=_v()
_(r,fKB)
if(_oz(z,149,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(r,cLB)
if(_oz(z,150,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(r,hMB)
if(_oz(z,151,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(r,oNB)
if(_oz(z,152,e,s,gg)){oNB.wxVkey=1
var b7D=_n('view')
_rz(z,b7D,'class',153,e,s,gg)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,154,e,s,gg)){o8D.wxVkey=1
var cEE=_v()
_(o8D,cEE)
if(_oz(z,155,e,s,gg)){cEE.wxVkey=1
}
var oFE=_v()
_(o8D,oFE)
if(_oz(z,156,e,s,gg)){oFE.wxVkey=1
}
var lGE=_v()
_(o8D,lGE)
if(_oz(z,157,e,s,gg)){lGE.wxVkey=1
}
cEE.wxXCkey=1
oFE.wxXCkey=1
lGE.wxXCkey=1
}
var x9D=_v()
_(b7D,x9D)
if(_oz(z,158,e,s,gg)){x9D.wxVkey=1
}
var o0D=_v()
_(b7D,o0D)
if(_oz(z,159,e,s,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(b7D,fAE)
if(_oz(z,160,e,s,gg)){fAE.wxVkey=1
}
var cBE=_v()
_(b7D,cBE)
if(_oz(z,161,e,s,gg)){cBE.wxVkey=1
var aHE=_n('view')
_rz(z,aHE,'class',162,e,s,gg)
var eJE=_v()
_(aHE,eJE)
var bKE=function(xME,oLE,oNE,gg){
var cPE=_mz(z,'view',['bindtap',164,'class',1,'data-site',2,'data-type',3],[],xME,oLE,gg)
var hQE=_v()
_(cPE,hQE)
if(_oz(z,168,xME,oLE,gg)){hQE.wxVkey=1
}
var oRE=_v()
_(cPE,oRE)
if(_oz(z,169,xME,oLE,gg)){oRE.wxVkey=1
}
hQE.wxXCkey=1
oRE.wxXCkey=1
_(oNE,cPE)
return oNE
}
eJE.wxXCkey=2
_2z(z,163,bKE,e,s,gg,eJE,'item','index','')
var tIE=_v()
_(aHE,tIE)
if(_oz(z,170,e,s,gg)){tIE.wxVkey=1
}
tIE.wxXCkey=1
_(cBE,aHE)
}
var hCE=_v()
_(b7D,hCE)
if(_oz(z,171,e,s,gg)){hCE.wxVkey=1
}
var oDE=_v()
_(b7D,oDE)
if(_oz(z,172,e,s,gg)){oDE.wxVkey=1
}
o8D.wxXCkey=1
x9D.wxXCkey=1
o0D.wxXCkey=1
fAE.wxXCkey=1
cBE.wxXCkey=1
hCE.wxXCkey=1
oDE.wxXCkey=1
_(oNB,b7D)
}
var cOB=_v()
_(r,cOB)
if(_oz(z,173,e,s,gg)){cOB.wxVkey=1
}
var cSE=_n('task-count-down')
_(r,cSE)
b3.wxXCkey=1
o4.wxXCkey=1
x5.wxXCkey=1
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
h9.wxXCkey=1
o0.wxXCkey=1
cAB.wxXCkey=1
oBB.wxXCkey=1
lCB.wxXCkey=1
lCB.wxXCkey=3
aDB.wxXCkey=1
tEB.wxXCkey=1
eFB.wxXCkey=1
bGB.wxXCkey=1
oHB.wxXCkey=1
xIB.wxXCkey=1
oJB.wxXCkey=1
fKB.wxXCkey=1
cLB.wxXCkey=1
hMB.wxXCkey=1
oNB.wxXCkey=1
cOB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx50_XC_1_2()
var lUE=_v()
_(r,lUE)
if(_oz(z,0,e,s,gg)){lUE.wxVkey=1
}
lUE.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/activity/addTrafficActivity/homePage.wxml'] = [$gwx50_XC_1, './pages/you/activity/addTrafficActivity/homePage.wxml'];else __wxAppCode__['pages/you/activity/addTrafficActivity/homePage.wxml'] = $gwx50_XC_1( './pages/you/activity/addTrafficActivity/homePage.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/activity/components/countdown/index.wxml'] = [$gwx50_XC_1, './pages/you/activity/components/countdown/index.wxml'];else __wxAppCode__['pages/you/activity/components/countdown/index.wxml'] = $gwx50_XC_1( './pages/you/activity/components/countdown/index.wxml' );
	;__wxRoute = "pages/you/activity/components/countdown/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/you/activity/components/countdown/index.js";define("pages/you/activity/components/countdown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{countdowns:{type:Number,observer:function(t,n,o){wx.j("ySg"),t!=n&&this.setData({countdown:t})}}},data:{countdown:"",hour:"",min:"",second:""},observers:{countdowns:function(t){var n=this;wx.j("WMo"),console.log("countdowns------------------",t),null!=t&&this.setData({countdown:t},(function(){wx.j("Xcb");var t=n;t.stopCountDown();t.data.countdown>0&&(t.timer=setInterval((function(){wx.j("aHG"),t.countingDown(),0===t.data.countdown&&(t.triggerEvent("myevent"),t.stopCountDown())}),1e3))}))}},ready:function(){var t=this;this.stopCountDown();this.data.countdown>0&&(this.timer=setInterval((function(){wx.j("dTL"),t.countingDown(),0===t.data.countdown&&(t.triggerEvent("myevent"),t.stopCountDown())}),1e3))},detached:function(){this.stopCountDown()},methods:{countingDown:function(){wx.j("zyt");var t=this.data.countdown-1e3;this.setData({countdown:t,hour:t>0?this.date_format_hour(t):"00",min:t>0?this.date_format_min(t):"00",second:t>0?this.date_format_second(t):"00"}),0===t&&(this.triggerEvent("initpage"),this.stopCountDown())},date_format_hour:function(t){return wx.j("4Zq"),this.simpleFormat(parseInt(t%864e5/36e5))},date_format_min:function(t){return wx.j("nX9"),this.simpleFormat(parseInt(t%36e5/6e4))},date_format_second:function(t){return wx.j("q0v"),this.simpleFormat(parseInt(t%6e4/1e3))},simpleFormat:function(t){return wx.j("KIq"),t>=10?t:"0"+t},stopCountDown:function(){wx.j("WJG"),clearInterval(this.timer)}}});
},{isPage:false,isComponent:true,currentFile:'pages/you/activity/components/countdown/index.js'});require("pages/you/activity/components/countdown/index.js");;__wxRoute = "pages/you/activity/addTrafficActivity/homePage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/you/activity/addTrafficActivity/homePage.js";define("pages/you/activity/addTrafficActivity/homePage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,o=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../../@babel/runtime/helpers/Arrayincludes");var a,s=require("../../../../@babel/runtime/helpers/defineProperty"),n=require("../../../../@babel/runtime/helpers/typeof"),c=require("../../../../cwx/cwx"),l=require("./service/request"),r=t(require("./service/alarm.js"));c.cwx.config.init();getApp();var h="addTrafficActivity_wx_auth",u=null;(0,c.CPage)({countDownTimer:null,timeClock:null,isGuideShare:!1,pageId:"10650079250",cachePopList:[],isCallBackFlag:!1,data:(a={rollInfoList:[],lookDialogType:"",extraData:null,navbarData:{title:"天天领现金",showCapsule:!0,showBack:!0,iconColor:"white",titleColor:"#000000",customHome:!0,customBack:!0},waterfallCallback:function(t){var o,e;wx.j("CPP");var i=(null==t?void 0:t.jumpurl)||"",a=u.data.userInfo;if(u.ubtTrace("c_gs_tripshoot_cashCampaign_article_click",{activityID:null==a?void 0:a.activityId,uid:null==a?void 0:a.mainClientAuth,platform:"wechat",actiontype:"Click",actioncode:"c_gs_tripshoot_cashCampaign_article_click",actionName:"点击笔记"}),u.setData({showNoteGesture:!1}),6==(null===(o=u.data)||void 0===o||null===(e=o.userInfo)||void 0===e?void 0:e.taskStatus)||c.cwx.user.isLogin()&&(i=i.includes("?")?"".concat(i,"&wxpopup=201&inpopup=true&_mktTaskActivityId=317sqhb&scene=ttlxj"):"".concat(i,"?wxpopup=201&inpopup=true&_mktTaskActivityId=317sqhb&scene=ttlxj")),i.indexOf("https://")>=0||i.indexOf("http://")>=0)c.cwx.component.cwebview({data:{url:encodeURIComponent(i)}});else{var s=i&&"/"==i[0]?i:"/".concat(i);c.cwx.navigateTo({url:s})}},options:null,source:"bank",appId:"99999999",ignoreLocation:!0,className:"waterfall-content",style:"margin-bottom: 100px;",globalInfo:{},hotelInfo:{},extra:"",showRetainPop:!1,showRule:!1,showPostSuccessPop:!1,showJoinEnterpriseWechatPop:!1,showNotLoginRedEnvelopes:!1,showRedEnvelopes:!1,showRedEnvelopesTips:!1,showNumberIsFull:!1,showBlacklistTips:!1,showSubscribePop:!1,showShareSuccess:!1,showSlipVerificationPop:!1,activitySettings:{},assistFriendsList:[],showNewUserWithDrawMoney:!1,showSharePop:!1,showInviteTimelineSuccess:!1,isLogin:c.cwx.user.isLogin(),isWxAuthed:!1,cashBalance:0,cashBalanceNew:null,userInfo:{}},s(a,"activitySettings",{}),s(a,"redEnvelopesInfo",{}),s(a,"subscribeId",null),s(a,"subscribeReceiveId",null),s(a,"browseNoteId",null),s(a,"toViewDom",null),s(a,"posterImg",null),s(a,"showFavoriteCard",!1),s(a,"isSubscription",null),s(a,"dingyueTaskId",""),s(a,"showMoreTask",!1),s(a,"finishInviteAmount",0),s(a,"couponName",""),s(a,"assistAmount",0),s(a,"showLoginedAssistInfo",!1),s(a,"isAndroid",!1),s(a,"showCommonTaskPop",!1),s(a,"taskInfo",null),s(a,"isQwAssistSuccess",!1),s(a,"guideShareStep",1),s(a,"showShareGuideMain",!1),s(a,"autoChoseCount",4),s(a,"remainTimeObj",null),s(a,"windControl",0),s(a,"showBtnNote",!1),s(a,"showNoteGesture",!1),s(a,"showAddQwPop",!1),s(a,"showNotAddQwPop",!1),a),getTaskList:function(t){wx.j("Zfe");var o=t.detail.taskList;this.setData({showMoreTask:o&&o.length>1}),this.handleBtnNote(o),console.log("taskList 任务组件返回的数量--------- getTaskList:",o)},continueAssist:function(){wx.j("FvZ"),this.setData({showNotAddQwPop:!1}),wx.removeStorageSync("you_gesture"),this.toWaterFallBox()},handleBtnNote:function(){var t,o,e=this,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];wx.j("4UE");var a=(null===(t=c.cwx.getCurrentPage())||void 0===t||null===(o=t.options)||void 0===o?void 0:o.clientAuth)||"",s=null==i?void 0:i.some((function(t){return!(610!=t.id&&611!=t.id&&612!=t.id&&614!=t.id&&890!=t.id&&891!=t.id&&892!=t.id&&893!=t.id||0!=t.status&&1!=t.status)})),n=wx.getStorageSync("you_click_share")||"";s&&n&&n=="".concat((new Date).getMonth()+1,"-").concat((new Date).getDate())&&!a&&wx.createSelectorQuery().select(".body-container").scrollOffset((function(t){wx.j("lGi"),console.log("滚动位置的top值:",t.scrollTop),t.scrollTop<360&&(e.setData({showBtnNote:!0}),e.ubtTraceAndlog("o_gs_tripshoot_cashCampaign_viewContentButton","Show","内容区域按钮引导-曝光"))})).exec()},onLoad:function(t){var o=this;return i(e().mark((function i(){var a,s,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(console.clear(),console.log("路由参数",t),console.log("env----------------------------:",c.__global.env),u=o,!t.toUrl){e.next=8;break}c.cwx.navigateTo({url:decodeURIComponent(t.toUrl)}),e.next=17;break;case 8:if(!t.entryId){e.next=12;break}c.cwx.setStorageSync("you_addactivity_entryid",t.entryId),e.next=17;break;case 12:return a=c.cwx.getCurrentPage(),s=c.cwx.getStorageSync("you_addactivity_entryid")||"c7c883eca151424e8181ebad71f0d7e7",n="/".concat(a.route,"?entryId=").concat(s).concat(o.jsonToString(a.options)),c.cwx.redirectTo({url:n}),e.abrupt("return");case 17:o.setData({options:t,tempId:"fat"==c.__global.env?"517hbdy":"317sqhbdy",subscribeId:"uat"==c.__global.env?102740:"fat"==c.__global.env?"103336":"151282",taskAssistTempid:"uat"==c.__global.env?"317sqhb":"fat"==c.__global.env?"nrlbtask2":"317sqhb",taskAssistCompid:"uat"==c.__global.env?103038:"fat"==c.__global.env?"103412":"172365",browseNoteId:"uat"==c.__global.env?103037:"fat"==c.__global.env?"103411":"151415",taskListTempId:"uat"==c.__global.env?"317sqhb":"fat"==c.__global.env?"nrlbtask2":"317sqhb",pageBrowseNoteId:"uat"==c.__global.env?103037:"fat"==c.__global.env?"105354":"218375",pageTaskListTempId:"uat"==c.__global.env?"317sqhb":"fat"==c.__global.env?"nrlbtask3":"317sqhb3",iconTaskTempid:"317widget",iconTaskCompid:"fat"==c.__global.env?"105882":"228836",iconTaskChannelCodeOne:"fat"==c.__global.env?"W5T3O6L664":"YCU6KOX676",iconTaskChannelCodeTwo:"fat"==c.__global.env?"N316OVM72X":"57GQWDNCWT"}),o.initAuthInfo(),c.cwx.user.isLogin()?setTimeout((function(){wx.j("nuu"),o.isCallBackFlag||o.getDetailInfo()}),1500):o.getDetailInfo(),o.saveTipsShow(),o.qyGetGroupEntryQrCodeWithUid();case 22:case"end":return e.stop()}}),i)})))()},onUnload:function(){c.cwx.Observer.removeObserverForKey("mkt_webview_h5_task_event_ttlxj")},jsonToString:function(t){wx.j("ElP");var o="";for(var e in t)o+="&".concat(e,"=").concat(t[e]);return o},onShow:function(){var t=this;1==this.data.userInfo.taskStatus?(console.log("onShow----调用首页接口"),this.getDetailInfo(!0)):console.log("onShow----不调用首页接口"),this.showShareSuccessPop();var o=wx.getStorageSync("addTrafficActivity_wx_userInfo");if(c.cwx.user.isLogin()&&o){this.setData({isLogin:!0});try{o=JSON.parse(o),this.getNickNameAvatHandler(o,1)}catch(t){}wx.removeStorage({key:"addTrafficActivity_wx_userInfo"})}try{c.cwx.Observer.addObserverForKey("mkt_webview_h5_task_event_ttlxj",(function(){wx.j("ZIH"),setTimeout((function(){wx.j("nJz"),t.setData({toViewDom:"waterfallBox"})}),400)}))}catch(t){}},toWaterFallBox:function(){var t=this;wx.j("BmK"),this.setData({toViewDom:"waterfallBox",showBtnNote:!1},(function(){wx.j("Dkb"),t.handleGesture()})),this.ubtTraceAndlog("c_gs_tripshoot_cashCampaign_viewContentButton","Click","内容区域按钮引导-点击")},handleGesture:function(){wx.j("4TT");var t=wx.getStorageSync("you_gesture")||"";console.log("showNoteGesture====",t),t||(this.setData({showNoteGesture:!0}),wx.setStorageSync("you_gesture",!0))},listenScroll:function(t){wx.j("aYs"),t.detail.scrollTop>440&&this.setData({showBtnNote:!1}),this.data.showNoteGesture&&(t.detail.scrollTop<420||t.detail.scrollTop>700)&&(console.log("showBtnNote====",t.detail.scrollTop,this.data.showNoteGesture),this.setData({showNoteGesture:!1}))},onReady:function(){var t=this;setTimeout((function(){wx.j("7TT");var o=(c.cwx.getCurrentPage()||{}).options,e=void 0===o?{}:o;t.setData({toViewDom:e&&e.pageSource&&2==e.pageSource?"noteTask":e&&e.pageSource&&3==e.pageSource?"waterfallBox":""},(function(){wx.j("3wx"),3==(null==e?void 0:e.pageSource)&&t.handleGesture()}))}),2e3)},qyGetGroupEntryQrCodeWithUid:function(){var t,o=this;wx.j("IsS");var e="fat"==c.__global.env?"137":"c7c883eca151424e8181ebad71f0d7e7",i={entryId:(null===(t=this.data.options)||void 0===t?void 0:t.entryId)||e,unionId:c.cwx.cwx_mkt.unionid};(0,l.qyGetGroupEntryQrCodeWithUid)(i,(function(t){if(wx.j("0kr"),0==t.errcode){var e=t.groupEntryActiveQrCode;o.setData({groupEntryActiveQrCode:e})}}))},onMyEvent:function(){wx.j("r40"),this.getDetailInfo(!0)},getWaterfallListMore:function(){wx.j("lNq"),this.waterfall=this.selectComponent("#waterfall"),console.log("瀑布流加载",this.waterfall),this.waterfall&&this.waterfall.getListMore()},onBack:function(){var t=this;wx.j("fBD");var o=this.data.userInfo,e=c.cwx.getStorageSync("you_retain_pop")||0,i=(new Date).getTime()||0;!e||i-e>1728e5?(this.setData({showRetainPop:!0,backType:"onBack"}),c.cwx.setStorageSync("you_retain_pop",(new Date).getTime()),this.ubtTrace("o_gs_tripshoot_cashCampaign_retain_expose",{activityID:null==o?void 0:o.activityId,uid:null==o?void 0:o.mainClientAuth,platform:"wechat",actiontype:"Show",actioncode:"o_gs_tripshoot_cashCampaign_retain_expose",actionName:"活动挽留弹窗曝光"})):this.setData({backType:"onBack"},(function(){wx.j("whx"),t.closeRetainPop()}))},onHome:function(){var t=this;wx.j("gcI");var o=this.data.userInfo,e=c.cwx.getStorageSync("you_retain_pop")||0,i=(new Date).getTime()||0;!e||i-e>1728e5?(this.setData({showRetainPop:!0,backType:"onHome"}),c.cwx.setStorageSync("you_retain_pop",(new Date).getTime()),this.ubtTrace("o_gs_tripshoot_cashCampaign_retain_expose",{activityID:null==o?void 0:o.activityId,uid:null==o?void 0:o.mainClientAuth,platform:"wechat",actiontype:"Show",actioncode:"o_gs_tripshoot_cashCampaign_retain_expose",actionName:"活动挽留弹窗曝光"})):this.setData({backType:"onHome"},(function(){wx.j("6JL"),t.closeRetainPop()}))},getMoreTasks:function(){var t=this;return i(e().mark((function o(){var i;return e().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(wx.j("teE"),6!==(null==(i=t.data.userInfo)?void 0:i.taskStatus)){o.next=5;break}return t.showToast("活动太火爆了，暂时无法参与，明天再来吧"),o.abrupt("return",!1);case 5:if(2!=(null==i?void 0:i.taskStatus)){o.next=8;break}return t.toLogin(),o.abrupt("return",!1);case 8:if(4!=(null==i?void 0:i.taskStatus)){o.next=11;break}return t.showBlacklistTipsPop(),o.abrupt("return",!1);case 11:(0,l.contentFissionInvite)({serverFrom:"miniProgram",openId:c.cwx.cwx_mkt.openid},(function(o){if(wx.j("mWc"),console.log("查询 contentFissionInvite 返回值",o),6==o.taskStatus)return t.showToast("活动太火爆了，暂时无法参与，明天再来吧"),!1;c.cwx.navigateTo({url:"/pages/market/web/index?from=https%3A%2F%2Fm.ctrip.com%2Factivitysetupapp%2Fmkt%2Findex%2Ftask_ttlxj"})})),t.ubtTraceAndlog("c_gs_tripshoot_cashCampaign_moreTask_click","Click","点击查看更多任务");case 13:case"end":return o.stop()}}),o)})))()},closeRetainPop:function(){wx.j("Q2O"),this.setData({showRetainPop:!1}),"onBack"==this.data.backType?c.cwx.navigateBack():"onHome"==this.data.backType&&c.cwx.switchTab({url:"/pages/home/homepage"})},navBack:function(){wx.j("w0g"),1==(getCurrentPages()||[]).length?c.cwx.switchTab({url:"/pages/home/homepage"}):c.cwx.navigateBack()},ubtTraceAndlog:function(t,o,e){wx.j("O59");var i=this.data,a=i.userInfo,s=i.options;this.ubtTrace(t,{activityID:null==a?void 0:a.activityId,uid:null==a?void 0:a.mainClientAuth,actiontype:o,channel:(null==s?void 0:s.innersid)||"",actioncode:t,actionName:e,platform:"wechat"}),console.log(t,{activityID:null==a?void 0:a.activityId,uid:null==a?void 0:a.mainClientAuth,actiontype:o,channel:(null==s?void 0:s.innersid)||"",actioncode:t,actionName:e})},complateSubscribeTask:function(t){wx.j("yab"),console.log("complateSubscribeTask------------",t),this.data.showShareSuccess&&this.ubtTraceAndlog("c_gs_tripshoot_cashCampaign_share_popup_close_click","Click","分享成功弹窗-关闭"),this.setData({showSubscribePop:!1,isSubscription:!0,showShareSuccess:!1})},shareAction:function(t,o){var e,i,a,s,n=this;wx.j("eOG");var r=(null==t||null===(e=t.currentTarget)||void 0===e||null===(i=e.dataset)||void 0===i?void 0:i.type)||"",h=(null==t||null===(a=t.currentTarget)||void 0===a||null===(s=a.dataset)||void 0===s?void 0:s.site)||"",u=this.data,d=u.userInfo,p=u.options;if(this.ubtTrace("c_gs_tripshoot_cashCampaign_invite_click",{activityID:null==d?void 0:d.activityId,uid:null==d?void 0:d.mainClientAuth,platform:"wechat",sid:p.sid,actiontype:"Click",actioncode:"c_gs_tripshoot_cashCampaign_invite_click",actionName:"点击去邀请",site:h}),2!=d.taskStatus)if(4!=(null==d?void 0:d.taskStatus))if(6!=(null==d?void 0:d.taskStatus)){var w={serverFrom:"miniProgram",openId:c.cwx.cwx_mkt.openid};(0,l.contentFissionInvite)(w,(function(t){wx.j("fj9");var e=t.taskStatus,i=t.finishInviteAmount;1==e?o?o&&o():(wx.setStorageSync("you_click_share","".concat((new Date).getMonth()+1,"-").concat((new Date).getDate())),n.setData({showSharePop:!0,finishInviteAmount:i}),n.isGuideShare=!(!r||"pop"!=r),n.ubtTrace("c_gs_tripshoot_cashCampaign_invite_expose",{activityID:null==d?void 0:d.activityId,uid:null==d?void 0:d.mainClientAuth,platform:"wechat",sid:p.sid,actiontype:"show",actioncode:"c_gs_tripshoot_cashCampaign_invite_expose",actionName:"用户分享弹窗曝光",channel:(null==p?void 0:p.innersid)||""})):6==e?n.showToast("活动太火爆了，暂时无法参与，明天再来吧"):8==e&&o?o&&o():n.showToast("请稍后再试")}))}else this.showToast("活动太火爆了，暂时无法参与，明天再来吧");else this.showBlacklistTipsPop();else this.toLogin()},batchReceiveResult:function(t){if(wx.j("hQ7"),!this.isCallBackFlag){this.getDetailInfo(),this.isCallBackFlag=!0;var o=t.detail.result;200==o.code||o.code}},countDownTime:function(t){var o=this;wx.j("5n9"),this.timeClock&&this.timeClock.stop(),this.timeClock=new r.default(Number(t),(function(t,e,i){wx.j("St0"),o.setData({remainTimeObj:{hour:t,min:e,second:i}})}),(function(){wx.j("v9u"),o.getDetailInfo()})),this.timeClock.start()},choseNolimitRedCard:function(){var t=this;wx.j("yKT"),this.countDownTimer&&clearInterval(this.countDownTimer);var o=this.data,e=o.userInfo,i=o.options;2!=(null==e?void 0:e.taskStatus)?this.setData({guideShareStep:2},(function(){wx.j("ETc"),setTimeout((function(){wx.j("waq"),t.setData({guideShareStep:3},(function(){wx.j("pVm"),t.ubtTrace("o_gs_tripshoot_cashCampaign_cash_voucher_expose",{activityID:null==e?void 0:e.activityId,uid:null==e?void 0:e.mainClientAuth,platform:"wechat",actiontype:"Show",actioncode:"o_gs_tripshoot_cashCampaign_cash_voucher_expose",actionName:"现金红包弹窗曝光",channel:(null==i?void 0:i.innersid)||""})}))}),800)})):this.toLogin()},closeGuideShare:function(){wx.j("BHH");var t=this.data.guideShareStep;4==t&&this.ubtTraceAndlog("c_gs_tripshoot_cashCampaign_shareToGroup_close","Click","分享到群聊弹窗_关闭"),1==t&&this.ubtTraceAndlog("c_gs_tripshoot_cashCampaign_cash_voucher_close","Click","已登录弹窗_关闭"),this.setData({showShareGuideMain:!1,guideShareStep:1}),this.dealPopList(this.cachePopList)},countDownGuideShareTime:function(){var t=this;wx.j("Dpd"),clearInterval(this.countDownTimer),this.countDownTimer=setInterval((function(){wx.j("QVD");var o=t.data.autoChoseCount-1;t.setData({autoChoseCount:o},(function(){wx.j("1xx"),o<=0&&(clearInterval(t.countDownTimer),t.choseNolimitRedCard())}))}),1e3)},closeSharePop:function(){wx.j("MW6"),this.setData({showSharePop:!1})},closeInviteTimelinePop:function(){wx.j("vID"),this.setData({showInviteTimelineSuccess:!1})},getSubscribetrack:function(){wx.j("1FQ");var t=this.data.userInfo;this.ubtTrace("c_gs_tripshoot_cashCampaign_subscription_click",{activityID:null==t?void 0:t.activityId,uid:null==t?void 0:t.mainClientAuth,platform:"wechat",actiontype:"Click",actioncode:"c_gs_tripshoot_cashCampaign_subscription_click",actionName:"订阅活动按钮点击"})},browseNoteClickTodo:function(t){var o=this;if(wx.j("T1k"),console.log("点击任务：",t),t.detail&&t.detail.taskItem&&t.detail.taskItem.id){var e=t.detail.taskItem.id;741==e||1796==e?this.shareAction("",(function(){wx.j("qv2"),o.setData({toViewDom:"waterfallBox"})})):610==e||611==e||612==e||614==e||890==e||891==e||892==e||893==e?this.setData({toViewDom:"waterfallBox"},(function(){wx.j("Erb"),o.handleGesture()})):812!=e&&2059!=e&&818!=e&&2165!=e||this.shareAction("",(function(){wx.j("dcl"),require.async("../../../market/directory/task/inviteHelpTask.js").then((function(o){wx.j("I7W"),o.customShare({},t.detail.taskItem).then((function(t){wx.j("blp"),console.log("customShare",t),c.cwx.navigateTo({url:t})}))})).catch((function(t){var o=t.mod,e=t.errMsg;wx.j("Rcw"),console.error("path: ".concat(o,", ").concat(e))}))}))}var i=this.data.userInfo;this.ubtTrace("c_gs_tripshoot_cashCampaign_browse_click",{activityID:null==i?void 0:i.activityId,uid:null==i?void 0:i.mainClientAuth,platform:"wechat",actiontype:"Click",actioncode:"c_gs_tripshoot_cashCampaign_browse_click",actionName:"点击看笔记"})},saveTipsShow:function(){wx.j("qrK");var t=this,o=t.data.userInfo;-1==c.cwx.util.systemInfo.model.indexOf("iPhone")&&t.setData({showSaveTips:!0,isAndroid:!0},(function(){wx.j("A6T"),t.ubtTrace("o_gs_tripshoot_cashCampaign_collect_expose",{activityID:null==o?void 0:o.activityId,uid:null==o?void 0:o.mainClientAuth,platform:"wechat",actiontype:"Show",actioncode:"o_gs_tripshoot_cashCampaign_collect_expose",actionName:"收藏小程序气泡曝光"}),setTimeout((function(){wx.j("voD"),t.setData({showSaveTips:!1})}),5e3)}))},getDetailInfo:function(t){var o=this;wx.j("2oq");var e=this.data.options,i=void 0===e?{}:e,a=null==i?void 0:i.clientAuth,n=null==i?void 0:i.taskId,r=this,h={env:1,serverFrom:"miniProgram",taskId:n||"",pageSource:(null==i?void 0:i.pageSource)||1,openId:c.cwx.cwx_mkt.openid};this.hasAssist||(h.inviterClientAuth=a),this.isCallBackFlag=!0,(0,l.getDetailInfo)(h,(function(t){wx.j("46n"),console.log("活动接口返回值",t),a&&a!=(null==t?void 0:t.mainClientAuth)||(r.ubtTrace("o_gs_tripshoot_cashCampaign_expose",{activityID:null==t?void 0:t.activityId,uid:null==t?void 0:t.mainClientAuth,platform:"wechat",identity:"主态",actiontype:"Show",actioncode:"o_gs_tripshoot_cashCampaign_expose",actionName:"活动主页曝光",channel:(null==i?void 0:i.innersid)||""}),console.log("o_gs_tripshoot_cashCampaign_expose",{activityID:null==t?void 0:t.activityId,uid:null==t?void 0:t.mainClientAuth,platform:"wechat",identity:"主态",actiontype:"Show",actioncode:"o_gs_tripshoot_cashCampaign_expose",actionName:"活动主页曝光",channel:(null==i?void 0:i.innersid)||""}));for(var e=[],n=0;n<4;n++){var l,h;if(null!=t&&null!==(l=t.friendAssistTask)&&void 0!==l&&null!==(h=l.assistFriends)&&void 0!==h&&h[n]){var u;e.push(null==t||null===(u=t.friendAssistTask)||void 0===u?void 0:u.assistFriends[n])}else{e.push({})}}o.countDownTime((null==t?void 0:t.refreshTime)||0);var d={};if(2!=(null==t?void 0:t.taskStatus)||t.dialogDtos&&t.dialogDtos.length){try{d=JSON.parse((null==t?void 0:t.indexConfig)||"{}")}catch(t){console.log("activitySettings配置错误",t)}var p,w=(null==t?void 0:t.cashBalance)||0,g=null==t?void 0:t.mainClientAuth,v=wx.getStorageSync(g);v&&(p=v),p&&"null"!=p?r.setData({cashBalance:p||0,cashBalanceNew:null}):(wx.setStorage({key:g,data:w}),r.setData({cashBalance:w}));var f=[];t.rollInfoList&&t.rollInfoList.map((function(t){wx.j("gZS");var o=t.lastIndexOf("￥");f.push({first:t.substring(0,o),second:t.substring(o+1,t.length)})})),console.log("用户------------------信息：",t),r.setData({userInfo:t,isSubscription:null==t?void 0:t.isSubscription,activitySettings:d,assistFriendsList:e,showNotLoginRedEnvelopes:!1,showRedEnvelopesTips:!1,showJoinEnterpriseWechatPop:!1,showPostSuccessPop:!1,countdown:Number(null==t?void 0:t.refreshTime),isLogin:2!=(null==t?void 0:t.taskStatus),extraData:t.inviteLookNotesAmountList?{taskList:[{id:"uat"==c.__global.env?174:"fat"==c.__global.env?741:1796,awards:t.inviteLookNotesAmountList},{id:"uat"==c.__global.env?186:"fat"==c.__global.env?812:2059,awards:t.inviteLookRankAmountList},{id:"uat"==c.__global.env?189:"fat"==c.__global.env?818:2165,awards:t.inviteLookPocketAmountList}]}:null,rollInfoList:f,windControl:t.inviteLookNotesAmount||t.inviteLookPocketAmount||t.inviteLookRankAmount?1:2},(function(){wx.j("4hP"),r.showNewUserWithDrawMoney(),r.showPop(),setTimeout((function(){wx.j("CTX"),r.setData({pageBrowseNoteId:"uat"==c.__global.env?103037:"fat"==c.__global.env?"105354":"218375",pageTaskListTempId:"uat"==c.__global.env?"317sqhb":"fat"==c.__global.env?"nrlbtask3":"317sqhb3"})}),300)}))}else{var _;try{var m=JSON.parse((null==t?void 0:t.indexConfig)||"{}");d.activityRule=(null==m?void 0:m.activityRule)||""}catch(t){console.log("activitySettings配置错误",t)}var k=a&&a!=(null==t?void 0:t.mainClientAuth)?"showNotLoginRedEnvelopes":"showShareGuideMain";o.setData((s(_={},k,!0),s(_,"userInfo",t),s(_,"assistFriendsList",e),s(_,"countdown",Number(null==t?void 0:t.refreshTime)),s(_,"activitySettings",d),_))}}))},toWithdrawalPage:function(){wx.j("xCA");var t,o=this.data.userInfo;(this.ubtTrace("c_gs_tripshoot_cashCampaign_withdraw_click",{activityID:null==o?void 0:o.activityId,uid:null==o?void 0:o.mainClientAuth,platform:"wechat",actiontype:"Click",actioncode:"c_gs_tripshoot_cashCampaign_withdraw_click",actionName:"点击提现"}),4!=(null==o?void 0:o.taskStatus))?(t="prd"==c.__global.env?"https://m.ctrip.com/webapp/you/cyactivity/addTrafficActivity/withdrawal.html":"fat"==c.__global.env?"https://m.ctrip.fat325.qa.nt.ctripcorp.com/webapp/you/cyactivity/addTrafficActivity/withdrawal.html":"https://m.uat.qa.nt.ctripcorp.com/webapp/you/cyactivity/addTrafficActivity/withdrawal.html",c.cwx.navigateTo({url:"/pages/hotel/components/webview/webview?data="+JSON.stringify({url:encodeURIComponent(t)})})):this.showBlacklistTipsPop()},showPop:function(){wx.j("gch");var t=this.data,o=t.userInfo,e=t.options,i=t.isNewCashOut,a=null==e?void 0:e.clientAuth,s=null==e?void 0:e.showShareCard,n=null==o?void 0:o.mainClientAuth;if(console.log("clientAuth--------------:",a),console.log("mainClientAuth--------------:",n),console.log(null==o?void 0:o.taskStatus),(a||i)&&wx.setStorage({key:"pageName",data:null}),4!=(null==o?void 0:o.taskStatus))return o.dialogDtos?this.dealPopList(o.dialogDtos):this.cashBalanceChange(),s?(this.shareAction(),void this.cashBalanceChange()):void 0;this.showBlacklistTipsPop()},dealPopList:function(t){if(wx.j("8Ix"),t&&0!=t.length){var o=t.shift();this.cachePopList=t;var e=this.data,i=e.userInfo,a=e.options;switch(o.dialogType){case"AssistTask":o.assistTaskDialogInfo.showAssistTaskDialog?this.getContentFissionCashDialogInfo(o.dialogType):this.dealPopList(this.cachePopList);break;case"Task":this.setData({taskInfo:o.taskInfo,showCommonTaskPop:!0});var s={activityID:null==i?void 0:i.activityId,uid:null==i?void 0:i.mainClientAuth,platform:"wechat",channel:(null==a?void 0:a.innersid)||"",taskid:a.taskId,actiontype:"Show",actioncode:"o_gs_tripshoot_cashCampaign_taskPopup_expose",actionName:"任务弹窗曝光"};this.ubtTrace("o_gs_tripshoot_cashCampaign_taskPopup_expose",s),console.log("o_gs_tripshoot_cashCampaign_taskPopup_expose",s);break;case"Assist":10==o.assistInfo.assistStatus?this.setData({showRedEnvelopes:!0,isQwAssistSuccess:!0,wecomCashAmount:o.assistInfo.wecomCashAmount,redEnvelopesInfo:{couponName:o.assistInfo.couponName}}):this.getRedEnvelopesStatus(o.assistInfo);break;case"CtripMoney":o.ctripMoneyInfo.isNewCashOut&&this.setData({assistAmount:o.ctripMoneyInfo.ctripMoney,couponName:o.ctripMoneyInfo.couponName,isNewCashOut:o.ctripMoneyInfo.isNewCashOut,showNotLoginRedEnvelopes:!0,showLoginedAssistInfo:!1});break;case"FinishedPublish":case"FinishedAddGroup":case"AssistedFriends":this.getContentFissionCashDialogInfo(o.dialogType);break;case"LookNotes":o.lookNotesDialogInfo.show?this.getContentFissionCashDialogInfo(o.dialogType):this.dealPopList(this.cachePopList);break;case"InviteLookNotesTask":o.inviteLookNotesTaskDialogInfo.show?this.getContentFissionCashDialogInfo(o.dialogType):this.dealPopList(this.cachePopList);break;case"LookRankTask":o.lookNotesDialogInfo.show?this.getContentFissionCashDialogInfo(o.dialogType):this.dealPopList(this.cachePopList);break;case"InviteLookRankTask":o.inviteLookNotesTaskDialogInfo.show?this.getContentFissionCashDialogInfo(o.dialogType):this.dealPopList(this.cachePopList);break;case"LookPocketTask":o.lookNotesDialogInfo.show?this.getContentFissionCashDialogInfo(o.dialogType):this.dealPopList(this.cachePopList);break;case"InviteLookPocketTask":o.inviteLookNotesTaskDialogInfo.show?this.getContentFissionCashDialogInfo(o.dialogType):this.dealPopList(this.cachePopList);break;default:this.cashBalanceChange()}}else this.cashBalanceChange()},qrcodeUbt:function(){wx.j("hr1");var t=this.data,o=t.userInfo,e=t.options,i={activityID:null==o?void 0:o.activityId,uid:null==o?void 0:o.mainClientAuth,platform:"wechat",channel:(null==e?void 0:e.innersid)||"",taskid:e.taskId,actiontype:"Longpress",actioncode:"c_gs_tripshoot_cashCampaign_qrcode_identify",actionName:"识别二维码"};this.ubtTrace("c_gs_tripshoot_cashCampaign_qrcode_identify",i)},getContentFissionCashDialogInfo:function(t){var o=this;wx.j("IP6");var e={dialogType:t,taskId:this.data.options.taskId};(0,l.getContentFissionCashDialogInfo)(e,(function(t){wx.j("3M2");var e=t.fissionDialog;e&&o.showDialog(e)}))},showDialog:function(t){var o,e=this;switch(wx.j("jvv"),t.dialogType){case"FinishedPublish":this.setData({publishArticleAmount:t.finishPublishInfo.publishArticleAmount,showPostSuccessPop:!0});break;case"FinishedAddGroup":this.setData({addGroupAmount:t.addGroupInfo.addGroupAmount,showJoinEnterpriseWechatPop:!0});break;case"AssistedFriends":var i=t.assistFriendsInfo.succeeAssistedFriends;4==((null==i||null===(o=i.assistFriends)||void 0===o?void 0:o.length)||0)&&this.setData({succeeAssistedFriends:i,showRedEnvelopesTips:!0});break;case"AssistTask":this.setData({showShareGuideMain:!0,guideShareStep:1},(function(){wx.j("ARX"),e.countDownGuideShareTime()}));break;case"LookNotes":this.setData({lookNotesInfo:t.lookNotesDialogInfo||{},showGuestNotePop:!0,lookDialogType:"notes"});break;case"InviteLookNotesTask":this.setData({lookNotesInfo:t.inviteLookNotesTaskDialogInfo||{},showOwnerNotePop:!0,lookDialogType:"notes"});break;case"LookRankTask":this.setData({lookNotesInfo:t.lookNotesDialogInfo||{},showGuestNotePop:!0,lookDialogType:"rank"});break;case"InviteLookRankTask":this.setData({lookNotesInfo:t.inviteLookNotesTaskDialogInfo||{},showOwnerNotePop:!0,lookDialogType:"rank"});break;case"LookPocketTask":this.setData({lookNotesInfo:t.lookNotesDialogInfo||{},showGuestNotePop:!0,lookDialogType:"pocket"});break;case"InviteLookPocketTask":this.setData({lookNotesInfo:t.inviteLookNotesTaskDialogInfo||{},showOwnerNotePop:!0,lookDialogType:"pocket"})}},taskClick:function(t){wx.j("0vo");var o=this.data,e=o.userInfo,i=o.taskInfo,a=o.options;if(t&&"assist"!=t){var s={activityID:null==e?void 0:e.activityId,uid:null==e?void 0:e.mainClientAuth,platform:"wechat",channel:(null==a?void 0:a.innersid)||"",taskid:a.taskId,actiontype:"Click",actioncode:"c_gs_tripshoot_cashCampaign_taskPopup_click",actionName:"任务弹窗点击"};this.ubtTrace("c_gs_tripshoot_cashCampaign_taskPopup_click",s)}if(2==e.taskStatus)return this.toLogin(),void this.setData({showCommonTaskPop:!1,showAddQwPop:!1,showNotAddQwPop:!1});if(i){var n={target:{dataset:{taskid:t&&"assist"==t?i.taskId:a.taskId}}},c=this.selectComponent("#taskComp");null==c||c.handleTask(n),console.log(n,"URL路径打印"),this.closeCommonPop(!0)}else this.closeCommonPop(!1)},closeCommonPop:function(t){var o=this;wx.j("GUr");var e=this.data,i=e.userInfo,a=e.options;if(t&&"object"==n(t)){var s={activityID:null==i?void 0:i.activityId,uid:null==i?void 0:i.mainClientAuth,platform:"wechat",channel:(null==a?void 0:a.innersid)||"",taskid:a.taskId,actiontype:"Click",actioncode:"c_gs_tripshoot_cashCampaign_taskPopup_close",actionName:"任务弹窗关闭"};this.ubtTrace("c_gs_tripshoot_cashCampaign_taskPopup_close",s)}this.setData({showCommonTaskPop:!1,showAddQwPop:!1,showNotAddQwPop:!1},(function(){wx.j("gmq"),!0!==t&&o.dealPopList(o.cachePopList)}))},showToast:function(t){wx.j("9cN"),wx.showToast({title:t,icon:"none",duration:2e3,mask:!0})},getRedEnvelopesStatus:function(t){var o=this;wx.j("27O");var e=this,i=e.data.options.clientAuth,a=this.data,s=a.userInfo,n=a.options,r={masterClientAuth:i,serverFrom:"miniProgram",openId:c.cwx.cwx_mkt.openid};(0,l.contentFissionAssistEntrance)(r,(function(a){wx.j("Fmz");var c,l=a.taskStatus,r=a.couponName,h=a.assistAmount;e.hasAssist=!0,c=9==l?"邀请已过期":8==l?"助力人数已满":7==l?"已参与过活动，无法被邀请":1==l?"邀请成功":6==l?"活动太火爆，暂时无法参与":"未登录",e.ubtTrace("o_gs_tripshoot_cashCampaign_expose",{activityID:null==s?void 0:s.activityId,uid:null==s?void 0:s.mainClientAuth,platform:"wechat",identity:"客态",inviter:i,status:c,actiontype:"Show",actioncode:"o_gs_tripshoot_cashCampaign_expose",actionName:"活动主页曝光",channel:(null==n?void 0:n.innersid)||""}),console.log("o_gs_tripshoot_cashCampaign_expose",{activityID:null==s?void 0:s.activityId,uid:null==s?void 0:s.mainClientAuth,platform:"wechat",identity:"客态",inviter:i,status:c,actiontype:"Show",actioncode:"o_gs_tripshoot_cashCampaign_expose",actionName:"活动主页曝光",channel:(null==n?void 0:n.innersid)||""}),1==l?0==t.alreadyFinishTask?(e.setData({showAddQwPop:!0,wecomCashAmount:t.wecomCashAmount,taskInfo:t.taskInfo}),e.ubtTrace("o_gs_tripshoot_cashCampaign_addWeCom_expose",{activityID:null==s?void 0:s.activityId,uid:null==s?void 0:s.mainClientAuth,platform:"wechat",actiontype:"Show",actioncode:"o_gs_tripshoot_cashCampaign_addWeCom_expose",actionName:"助力加企微弹窗曝光",channel:(null==n?void 0:n.innersid)||""})):e.setData({showNotLoginRedEnvelopes:!0,assistAmount:h,couponName:r,showLoginedAssistInfo:!0}):3==l?o.showToast("活动过期了！"):4==l?e.showBlacklistTipsPop():6==l?o.showToast("活动太火爆，暂时无法参与！"):7==l?o.showToast("抱歉,您已参与过分红包,不能再参与,快去做任务领现金吧"):9==l?o.showToast("邀请过期了，快去做任务领现金吧"):8==l&&e.setData({showNumberIsFull:!0}),1!=l&&8!=l&&o.dealPopList(o.cachePopList),6!=l&&7!=l&&9!=l||setTimeout((function(){wx.j("BeQ"),e.successAssistedFriends()}),1e3)}))},successAssistedFriends:function(){var t,o;wx.j("0LI");var e=this.data.userInfo;null!=e&&e.publishArticleAmount?this.setData({showPostSuccessPop:!0}):null!=e&&e.addGroupAmount?this.setData({showJoinEnterpriseWechatPop:!0}):4!==((null==e||null===(t=e.succeeAssistedFriends)||void 0===t||null===(o=t.assistFriends)||void 0===o?void 0:o.length)||0)?this.cashBalanceChange():this.setData({showRedEnvelopesTips:!0})},cashBalanceChange:function(t){wx.j("UWj");var o=this,e=o.data,i=e.userInfo,a=e.isSubscription,s=t||(null==i?void 0:i.cashBalance),n=null==i?void 0:i.mainClientAuth,c=wx.getStorageSync(n);!a&&null!=i&&i.isFirstAmountPopUp&&(o.ubtTraceAndlog("o_gs_tripshoot_cashCampaign_subscribe_popup_expose","Show","完成任务引导订阅弹窗曝光"),o.setData({showSubscribePop:!0})),s&&c&&c!=s&&(wx.setStorage({key:n,data:s}),setTimeout((function(){wx.j("OKl"),o.setData({cashBalanceNew:s})}),1e3))},showBlacklistTipsPop:function(){wx.j("2zW"),this.setData({showBlacklistTips:!0})},showNewUserWithDrawMoney:function(){wx.j("oQo");var t=this,o=t.data.userInfo;!o.isWithDraw&&(null==o?void 0:o.cashBalance)>0&&wx.getStorage({key:"WithDrawMoney",success:function(o){wx.j("7ph"),console.log(o.data),"yes"!=o.data&&t.setData({showNewUserWithDrawMoney:!0},(function(){wx.j("ngA"),wx.setStorage({key:"WithDrawMoney",data:"yes"}),setTimeout((function(){wx.j("ZAJ"),t.setData({showNewUserWithDrawMoney:!1})}),5e3)}))}})},closePromptPop:function(){wx.j("pjW");var t=this.data,o=t.showShareSuccess,e=t.showSubscribePop;o?this.ubtTraceAndlog("c_gs_tripshoot_cashCampaign_share_popup_close_click","Click","分享成功弹窗-关闭"):e&&this.ubtTraceAndlog("c_gs_tripshoot_cashCampaign_subscribe_popup_close_click","Click","完成任务引导弹窗_点击关闭"),this.setData({showBlacklistTips:!1,showPushMessageTips:!1,showUpdateVersionTips:!1,showShareSuccess:!1,showSlipVerificationPop:!1,showFavoriteCard:!1,showSubscribePop:!1,showRetainPop:!1})},showVerifyModule:function(){var t=this;wx.j("KI4"),this.setData({showSlipVerificationPop:!0},(function(){wx.j("u8V"),t.showVerification()}))},showVerification:function(t){wx.j("NWS");var o=this,e=this.data,i=e.userInfo,a=e.options,s=e.isNewCashOut;null==a||a.clientAuth,null==i||i.mainClientAuth;c.cwx.locate.startGetCtripCity((function(t){var e,i,a,n,l;wx.j("fHW"),t.error?(e="error",i="error",a="error",n="error",l="error"):(e=t.data.CityLatitude,i=t.data.CityLongitude,a=t.data.CountryName,n=t.data.ProvinceName,l=t.data.CityEntities.CityName),o.setData({settings:{codeImageType:"popup",appId:"100032106",businessSite:"market_fissionactivity_miniapp_pic",dev:"prd"===c.__global.env?"pro":"uat",width:"280px",height:"40px",margin:"auto",textslider:!0,language:c.cwx.util.systemInfo.language,openid:c.cwx.cwx_mkt.openid,unionid:c.cwx.cwx_mkt.unionid,model:c.cwx.util.systemInfo.model,wx_version:c.cwx.util.systemInfo.version,gpsLatitude:e,gpsLongitude:i,country:a,province:n,city:l,duid:c.cwx.user.duid,windowWidth:c.cwx.util.systemInfo.windowWidth,windowHeight:c.cwx.util.systemInfo.windowHeight,chooseOpt:{position:"fixed",width:"240px",height:"160px",type:"pop"},stateChange:function(t){wx.j("WWE"),0==t?"undefined"!=typeof console&&console.log("滑块显示state:",t):1==t?"undefined"!=typeof console&&console.log("选字验证码弹框出现 state:",t):2==t&&"undefined"!=typeof console&&console.log("选字验证码弹框消失 state:",t)},onSelectFail:function(){wx.j("yNN"),console.log("select fail")},onSelectClose:function(){wx.j("vSm"),console.log("select close")},resultHandler:function(t){wx.j("OcR"),console.log("-----------------",t),"success"==t.checkState||"hidden"==t.checkState?(o.setData({showSlipVerificationPop:!1}),s?o.setData({isNewCashOut:!1}):o.getHelpRedEnvelopes(t),console.log("验证成功")):console.log("验证失败")}}})}),"destination-place")},getHelpRedEnvelopes:function(t){var o=this;wx.j("i5Z");var e=this,i=this.data,a=i.userInfo,s=i.options,n={masterClientAuth:null==s?void 0:s.clientAuth,env:1,serverFrom:"miniProgram",innerSid:(null==s?void 0:s.innersid)||"",code:(null==t?void 0:t.token)||"",version:(null==t?void 0:t.version)||"",openId:c.cwx.cwx_mkt.openid};(0,l.contentFissionAssist)(n,(function(t){wx.j("S2o");var i=null==t?void 0:t.assistStatus;e.hasAssist=!0,2==i?o.showToast("邀请过期了，快去做任务领现金吧"):1==i?o.showToast("抱歉,您已参与过分红包,不能再参与,快去做任务领钱吧"):3==i?e.setData({showNumberIsFull:!0}):6==i?e.showBlacklistTipsPop():7==i?o.showToast("活动太火爆了，奖励将延迟到明天发放，敬请期待"):9==i?(e.hasAssist=!1,e.taskClick("assist")):11==i?o.continueAssist():0==i&&e.setData({showRedEnvelopes:!0,redEnvelopesInfo:t,isQwAssistSuccess:!1},(function(){wx.j("Sf4"),e.ubtTrace("o_gs_tripshoot_cashCampaign_redPackets_expose",{activityID:null==a?void 0:a.activityId,uid:null==a?void 0:a.mainClientAuth,platform:"wechat",actiontype:"Show",actioncode:"o_gs_tripshoot_cashCampaign_redPackets_expose",actionName:"红包弹窗曝光"})}))}))},toReceiveCash:function(){var t=this;wx.j("JCK");var o=this.data,e=(o.userInfo,o.isNewCashOut);this.setData({showNumberIsFull:!1},(function(){wx.j("nk3"),e?c.cwx.redirectTo({url:"/pages/you/activity/addTrafficActivity/homePage"}):t.dealPopList(t.cachePopList)}))},getMoreRedEnvelopes:function(){var t=this;wx.j("iVT"),this.setData({showRedEnvelopesTips:!1},(function(){wx.j("1Lz"),t.cashBalanceChange()}))},inviteTimeline:function(){wx.j("tiZ");var t=this;t.isWritePhotosAlbum().then((function(o){wx.j("NI1"),console.log("授权成功",o),t.savePoster()}),(function(o){wx.j("mhw"),console.log("授权失败",o),null==o.authSetting["scope.writePhotosAlbum"]?wx.authorize({scope:"scope.writePhotosAlbum",success:function(o){wx.j("xhf"),console.log("授权成功",o),t.savePoster()},fail:function(o){wx.j("GdH"),t.showToast("您没有授权，无法保存到相册"),console.log("授权``失败",o)}}):t.getSettingWritePhotosAlbum()}))},savePoster:function(){wx.j("Lw8");var t=this,o=t.data,e=o.userInfo,i=o.options,a={serverFrom:"miniProgram",innerSid:(null==i?void 0:i.innersid)||"",entryId:(null==i?void 0:i.entryId)||"",version:2,openId:c.cwx.cwx_mkt.openid};wx.showLoading({title:"加载中"}),setTimeout((function(){wx.j("J1S"),wx.hideLoading()}),3e3),(0,l.contentFissionGenerateReport)(a,(function(o){wx.j("2s4"),console.log("海报：",o);var a=o.taskStatus,s=o.imageUrl;1==a&&(t.setData({posterImg:s}),wx.downloadFile({url:s,success:function(o){wx.j("RZ1"),wx.saveImageToPhotosAlbum({filePath:o.tempFilePath,success:function(o){wx.j("XkE"),console.log("保存结果--------------------：",o),t.setData({showSharePop:!1,showInviteTimelineSuccess:!0,posterImg:s,showShareGuideMain:!1,guideShareStep:1}),t.ubtTrace("c_gs_tripshoot_cashCampaign_inviteChannel_click",{activityID:null==e?void 0:e.activityId,uid:null==e?void 0:e.mainClientAuth,button:"微信",actiontype:"Click",actioncode:"c_gs_tripshoot_cashCampaign_inviteChannel_click",actionName:"点击邀请渠道",platform:"wechat",channel:(null==i?void 0:i.innersid)||"",key:"2"})},fail:function(o){wx.j("OuT"),"saveImageToPhotosAlbum:fail auth deny"===o.errMsg&&(t.getSettingWritePhotosAlbum(),console.log("拒绝授权")),console.log("保存结果2--------------------：",o)}})},fail:function(){}}))}))},getSettingWritePhotosAlbum:function(){wx.j("SDL");var t=this;wx.openSetting({success:function(o){wx.j("oUi"),console.log("--22--2--",o),o.authSetting["scope.writePhotosAlbum"]?(t.savePoster(),console.log("获取权限成功，给出再次点击图片保存到相册的提示。")):t.showToast("您没有授权，无法保存到相册")},fail:function(t){wx.j("LoO"),console.log("打开openSetting失败：",t)}})},isWritePhotosAlbum:function(){return wx.j("pqF"),new Promise((function(t,o){wx.j("hjy"),wx.getSetting({success:function(e){wx.j("F8s"),console.log("授权信息",e),e.authSetting["scope.writePhotosAlbum"]?t(!0):o(e)}})}))},inviteFriends:function(){wx.j("kHj");var t=this.data,o=t.userInfo,e=t.options;this.ubtTrace("c_gs_tripshoot_cashCampaign_inviteChannel_click",{activityID:null==o?void 0:o.activityId,uid:null==o?void 0:o.mainClientAuth,button:"微信",actiontype:"Click",actioncode:"c_gs_tripshoot_cashCampaign_inviteChannel_click",actionName:"点击邀请渠道",platform:"wechat",channel:(null==e?void 0:e.innersid)||"",key:"1"}),this.setData({showSharePop:!1}),wx.setStorage({key:"shareFriend",data:this.isGuideShare?"popyes":"yes"})},showShareSuccessPop:function(){wx.j("pBO");var t=this;t.data.userInfo;wx.getStorage({key:"shareFriend",success:function(o){if(wx.j("mGx"),"yes"==o.data||"popyes"==o.data){var e="yes"==o.data?"showShareSuccess":"guideShareStep";t.setData(s({},e,"guideShareStep"!=e||4),(function(){wx.j("EiC"),"guideShareStep"==e?t.ubtTraceAndlog("o_gs_tripshoot_cashCampaign_shareToGroup_expose","Show","分享到群聊弹窗曝光"):t.ubtTraceAndlog("o_gs_tripshoot_cashCampaign_shareSuccess_expose","Show","分享成功弹窗曝光"),wx.setStorage({key:"shareFriend",data:"no"})}))}}})},onShareAppMessage:function(t){var o,e,i=this.data,a=i.userInfo,s=i.options,c=null==a?void 0:a.mainClientAuth,l={};t&&"button"===t.from&&c&&(l.clientAuth=c),t&&"menu"===t.from&&null!=s&&s.taskId&&(l.taskId=null==s?void 0:s.taskId),null!=s&&s.innersid&&(l.innersid=null==s?void 0:s.innersid),null!=s&&s.entryId&&(l.entryId=null==s?void 0:s.entryId);var r="pages/you/activity/addTrafficActivity/homePage?"+function(t){if(wx.j("yGx"),"string"==typeof t)return t;if("object"!=n(t))return"";var o="";for(var e in t)o+=e+"="+(t[e]||"")+"&";return o.substring(0,o.lastIndexOf("&"))}(l),h=this.data.activitySettings,u=h.shareTitle,d=h.shareImg;return t&&"shareToGroup"==(null===(o=t.target)||void 0===o||null===(e=o.dataset)||void 0===e?void 0:e.site)&&this.ubtTraceAndlog("c_gs_tripshoot_cashCampaign_shareToGroup_click","Click","分享到群聊弹窗_分享点击"),{title:u,path:r,imageUrl:d}},onAddToFavorites:function(){return this.setData({showFavoriteCard:!0}),{title:"天天领现金",imageUrl:"https://pages.c-ctrip.com/travesnap-j/addTrafficActivity/AndroidIcon.png",query:"isfavorites=true"}},initAuthInfo:function(){wx.j("uc2");var t=wx.getStorageSync(h);t&&Date.now()-Number(t)<6048e5&&this.setData({isWxAuthed:!0})},closeRedEnvelopes:function(){wx.j("k5u");var t=this;this.setData({showRedEnvelopes:!1,showRedEnvelopesTips:!1,showNotAddQwPop:!1},(function(){wx.j("VrH"),t.getDetailInfo(!0)}))},toSubscribe:function(){var t=this;wx.j("PpO"),c.cwx.mkt.subscribeMsg(["1CSJ70HpqAd-j9018q2Yr97LRsVG1-7ZeIX5csdRkgc"],(function(o){wx.j("oZm"),t.closeAssistSuccess()}))},closeAssistSuccess:function(){var t=this;wx.j("qpE"),this.hasAssist=!0,this.setData({showRedEnvelopes:!1},(function(){wx.j("e6I"),t.getDetailInfo(!0)}))},closeAddQwPop:function(){wx.j("V31");var t=this.data,o=t.userInfo,e=t.options;this.setData({showAddQwPop:!1,showNotAddQwPop:!0}),this.ubtTrace("c_gs_tripshoot_cashCampaign_addWeCom_close_click",{activityID:null==o?void 0:o.activityId,uid:null==o?void 0:o.mainClientAuth,platform:"wechat",actiontype:"Show",actioncode:"c_gs_tripshoot_cashCampaign_addWeCom_close_click",actionName:"助力加企微弹窗_点击关闭",channel:(null==e?void 0:e.innersid)||""}),this.ubtTrace("o_gs_tripshoot_cashCampaign_addWeCom_fail_expose",{activityID:null==o?void 0:o.activityId,uid:null==o?void 0:o.mainClientAuth,platform:"wechat",actiontype:"Show",actioncode:"o_gs_tripshoot_cashCampaign_addWeCom_fail_expose",actionName:"助力未成功弹窗曝光",channel:(null==e?void 0:e.innersid)||""})},closePostSuccessPop:function(){var t=this;wx.j("BbO");var o=this;o.data.userInfo;this.setData({showPostSuccessPop:!1},(function(){wx.j("ZcA"),t.dealPopList(t.cachePopList),o.cashBalanceChange()}))},closeJoinEnterpriseWechatPop:function(){var t=this;wx.j("qH7");var o=this;o.data.userInfo;this.setData({showJoinEnterpriseWechatPop:!1,showOwnerNotePop:!1,showGuestNotePop:!1},(function(){wx.j("cmk"),t.dealPopList(t.cachePopList),o.cashBalanceChange()}))},getMoreRedEnvelopesAfterAssist:function(){wx.j("Aym");var t=this,o=this.data.userInfo;this.ubtTrace("c_gs_tripshoot_cashCampaign_recieve_click",{activityID:null==o?void 0:o.activityId,uid:null==o?void 0:o.mainClientAuth,platform:"wechat",actiontype:"Click",actioncode:"c_gs_tripshoot_cashCampaign_recieve_click",actionName:"收下红包"}),this.setData({showRedEnvelopes:!1},(function(){wx.j("jDW"),t.getDetailInfo(!0)}))},login:function(t){wx.j("r8J");var o=this,e=o.data,i=e.userInfo,a=e.options;this.setData({showNotLoginRedEnvelopes:!1,showAddQwPop:!1,showNotAddQwPop:!1},(function(){wx.j("Ny5"),console.log("userInfo.taskStatus:",i),2!=i.taskStatus?o.showVerifyModule():o.toLogin()})),t&&t.currentTarget&&t.currentTarget.dataset.site&&"addQw"==t.currentTarget.dataset.site?o.ubtTrace("c_gs_tripshoot_cashCampaign_addWeCom_click",{activityID:null==i?void 0:i.activityId,uid:null==i?void 0:i.mainClientAuth,platform:"wechat",actiontype:"Show",actioncode:"c_gs_tripshoot_cashCampaign_addWeCom_click",actionName:"助力加企微弹窗_点击去助力",channel:(null==a?void 0:a.innersid)||""}):t&&t.currentTarget&&t.currentTarget.dataset.site&&"addQwAgain"==t.currentTarget.dataset.site&&o.ubtTrace("c_gs_tripshoot_cashCampaign_addWeComfail_tocomplete_click",{activityID:null==i?void 0:i.activityId,uid:null==i?void 0:i.mainClientAuth,platform:"wechat",actiontype:"Show",actioncode:"c_gs_tripshoot_cashCampaign_addWeComfail_tocomplete_click",actionName:"助力未成功弹窗-点击去完成任务",channel:(null==a?void 0:a.innersid)||""})},showRulePop:function(){wx.j("wfu"),this.setData({showRule:!0})},closeRulePop:function(){wx.j("tcJ"),this.setData({showRule:!1})},toLogin:function(){wx.j("n27");var t=this;wx.setStorage({key:"pageName",data:"loginPage"}),c.cwx.user.login({callback:function(o){wx.j("G23"),"0"===o.ReturnCode&&t.setData({isLogin:!0,showShareGuideMain:!1},(function(){wx.j("Gmn"),console.log("-------------------------------登录返回"),t.getDetailInfo()}))}})},isAuthorize:function(){return wx.j("Q1O"),new Promise((function(t,o){wx.j("HA5"),wx.getSetting({success:function(e){wx.j("zYe"),console.log("授权信息",e),e.authSetting["scope.userInfo"]?t(!0):o(!1)}})}))},saveUserInfoTologin:function(){var t=this;wx.j("RNG"),this.getAuthUserInfo((function(o){wx.j("myk"),!o&&t.toLogin()}))},saveUserInfoToAssist:function(){var t=this;wx.j("r9c"),this.getAuthUserInfo((function(o){wx.j("hX3"),t.login()}))},saveUserInfoToShareAction:function(t){var o=this;wx.j("XAU"),this.getAuthUserInfo((function(){wx.j("V7a"),o.shareAction(t)}))},getAuthUserInfo:function(t){wx.j("Q2L");var o=this;o.setData({loginType:1}),wx.getUserProfile?wx.getUserProfile({desc:"用于显示好友助力信息",success:function(e){wx.j("Lfb"),o.getNickNameAvatHandler(e.userInfo,0,t)},fail:function(){wx.j("Awa"),t&&t()},complete:function(){}}):this.showToast("亲，微信版本较低，请升级为新版后，再试！")},getNickNameAvatHandler:function(t,e,i){wx.j("7BR"),console.log("设置用户信息",t);if(null!=t&&t.nickName){var a={nickName:t.nickName,avatarUrl:t.avatarUrl};if(this.setData({userInfo:o(o({},this.data.userInfo),a),hasUserInfo:!0,isWxAuthed:!0}),wx.setStorageSync(h,Date.now()),c.cwx.user.isLogin())return void(0,l.contentFissionSaveUserInfo)({data:{headImage:t.avatarUrl,nickName:t.nickName},cb:function(){wx.j("mxA"),i&&i("notNeedLogin")}});1!==e&&(wx.setStorageSync("addTrafficActivity_wx_userInfo",JSON.stringify(a)),i&&i())}},getDingyueList:function(t){var o;wx.j("TXy");var e=t.detail,i=e.taskList,a=e.userInfo;console.log("taskList---------:",i),console.log("taskList 任务组件返回的数量--------- getDingyueList:",i.length);var s=null===(o=i[0])||void 0===o?void 0:o.id;this.setData({dingyueTaskId:s});try{this.ubtTrace("o_gs_tripshoot_cashCampaign_retain_expose",{activityID:null==a?void 0:a.activityId,uid:null==a?void 0:a.mainClientAuth,platform:"wechat",actiontype:"getDingyueList",actioncode:"o_gs_tripshoot_cashCampaign_retain_expose",actionName:"查看任务组件的数量: ".concat(i.length)})}catch(t){}},handleDingyue:function(t){wx.j("BdM");var o=this.data,e=o.showSubscribePop,i=o.showShareSuccess;e?this.ubtTraceAndlog("c_gs_tripshoot_cashCampaign_subscribe_popup_click","Click","完成任务引导弹窗_点击订阅"):i&&this.ubtTraceAndlog("c_gs_tripshoot_cashCampaign_share_subscribe_click","Click","分享成功弹窗-点击订阅消息");var a=this.selectComponent(".task-dingyue");null==a||a.handleTask(t)}});
},{isPage:true,isComponent:true,currentFile:'pages/you/activity/addTrafficActivity/homePage.js'});require("pages/you/activity/addTrafficActivity/homePage.js");$gwx50_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_2 || [];
function gz$gwx50_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_2=true;
var x=['./pages/you/place/webcast/home.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/place/webcast/home.wxml'] = [$gwx50_XC_2, './pages/you/place/webcast/home.wxml'];else __wxAppCode__['pages/you/place/webcast/home.wxml'] = $gwx50_XC_2( './pages/you/place/webcast/home.wxml' );
	;__wxRoute = "pages/you/place/webcast/home";__wxRouteBegin = true;__wxAppCurrentFile__="pages/you/place/webcast/home.js";define("pages/you/place/webcast/home.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../cwx/cwx.js");(0,o.CPage)({pageId:"10650045701",data:{},onLoad:(e=a(r().mark((function e(a){var o,i,n;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:o=Object.keys(a),i="",o.forEach((function(e,r){wx.j("KXz");var o=a[e];if("[object Object]"==Object.prototype.toString.call(o)){var n=t({},o);try{o=JSON.stringify(n)}catch(r){o=a[e]}}i=i+(0===r?"?":"&")+e+"="+o})),this.oldUrlParam="/pages/live/webcast/home"+i,n="/pages/you/place/webcast/home"+i,this.ubtTrace("o_live_wx_error_old_url",{param:i,oldUrl:n,newUrl:this.oldUrlParam}),console.info("我的链接： "+JSON.stringify(a)),console.info("我的链接： "+this.oldUrlParam);case 8:case"end":return e.stop()}}),e,this)}))),function(r){return e.apply(this,arguments)}),onReady:function(){o.cwx.redirectTo({url:this.oldUrlParam})}});
},{isPage:true,isComponent:true,currentFile:'pages/you/place/webcast/home.js'});require("pages/you/place/webcast/home.js");$gwx50_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_3 || [];
function gz$gwx50_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_3=true;
var x=['./pages/you/user/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/user/index.wxml'] = [$gwx50_XC_3, './pages/you/user/index.wxml'];else __wxAppCode__['pages/you/user/index.wxml'] = $gwx50_XC_3( './pages/you/user/index.wxml' );
	;__wxRoute = "pages/you/user/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/you/user/index.js";define("pages/you/user/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../cwx/cwx.js");(0,r.CPage)({onLoad:function(t){console.log("options",t);var c=Object.keys(t),o="";c.forEach((function(r,c){wx.j("JZk");var a=t[r];if("[object Object]"==Object.prototype.toString.call(a)){var i=e({},a);try{a=JSON.stringify(i)}catch(e){a=t[r]}}o=o+(0===c?"?":"&")+r+"="+a})),r.cwx.sendUbtByPage.ubtDevTrace("user",!0),r.cwx.redirectTo({url:"/pages/ugc/user/index"+o})}});
},{isPage:true,isComponent:true,currentFile:'pages/you/user/index.js'});require("pages/you/user/index.js");$gwx50_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_4 || [];
function gz$gwx50_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_4=true;
var x=['./pages/you/destination/destination.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destination/destination.wxml'] = [$gwx50_XC_4, './pages/you/destination/destination.wxml'];else __wxAppCode__['pages/you/destination/destination.wxml'] = $gwx50_XC_4( './pages/you/destination/destination.wxml' );
	;__wxRoute = "pages/you/destination/destination";__wxRouteBegin = true;__wxAppCurrentFile__="pages/you/destination/destination.js";define("pages/you/destination/destination.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../cwx/cwx.js");i.cwx.config.init(),(0,i.CPage)({pageId:"10650008566",data:{options:null},onLoad:function(t){this.setData({options:t});var s="/pages/you/destinationpage/destinationpage",r=[];t.districtId&&r.push("districtId="+parseInt(t.districtId,10)),t.viewDistrictId&&r.push("viewDistrictId="+parseInt(t.viewDistrictId,10)),t.fromDistrictId&&r.push("fromDistrictId="+parseInt(t.fromDistrictId,10)),t.isCrhPage&&r.push("isCrhPage="+t.isCrhPage),t.hrefId&&r.push("hrefId="+t.hrefId&&t.hrefId.replace(/(^\s*)|(\s*$)/g,"")||""),r.length>0&&(s=s+"?"+r.join("&")),i.cwx.redirectTo({url:s})}});
},{isPage:true,isComponent:true,currentFile:'pages/you/destination/destination.js'});require("pages/you/destination/destination.js");$gwx50_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_5 || [];
function gz$gwx50_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_scrolltolower'])
Z([[7],[3,'hrefId']])
Z([3,'true'])
Z([a,[3,'height:'],[[7],[3,'windowHei']],[3,'px']])
Z([[7],[3,'bannerData']])
Z([[8],'bannerData',[[7],[3,'bannerData']]])
Z([3,'destinationBanner'])
Z([[7],[3,'squareData']])
Z([[8],'squareData',[[7],[3,'squareData']]])
Z([3,'destinationSquare'])
Z([[7],[3,'compassGuideModuleV2']])
Z([[8],'compassGuideModuleV2',[[7],[3,'compassGuideModuleV2']]])
Z([3,'compassGuideModuleV2Component'])
Z([[7],[3,'strategyData']])
Z([[8],'strategyData',[[7],[3,'strategyData']]])
Z([3,'destinationStrategyBook'])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'bannerData']]]],[[2,'!'],[[2,'!'],[[7],[3,'siteObj']]]]])
Z([[7],[3,'adHeight']])
Z([3,'05GLOYVA0581XQRAZRWXONXZ'])
Z([[7],[3,'siteObj']])
Z([[7],[3,'adWidth']])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'bannerData']]]],[[2,'!'],[[2,'!'],[[7],[3,'siteObj']]]]])
Z([[7],[3,'adWidth2']])
Z([3,'05GLOYVA0581XQRAZRGLRAJM'])
Z(z[19])
Z(z[22])
Z([[7],[3,'playLiveEatList']])
Z([[8],'playLiveEatList',[[7],[3,'playLiveEatList']]])
Z([3,'playLiveEatListComponent'])
Z([[7],[3,'trainData']])
Z([[8],'trainData',[[7],[3,'trainData']]])
Z([3,'destinationTrainTicket'])
Z([[7],[3,'hotelData']])
Z([[8],'hotelData',[[7],[3,'hotelData']]])
Z([3,'destinationHotel'])
Z([[7],[3,'gowhereData']])
Z([[8],'gowhereData',[[7],[3,'gowhereData']]])
Z([3,'destinationGowhere'])
Z([[7],[3,'themeData']])
Z([[8],'themeData',[[7],[3,'themeData']]])
Z([3,'destinationTheme'])
Z([[7],[3,'specialFoods']])
Z([[8],'specialFoods',[[7],[3,'specialFoods']]])
Z([3,'destinationSpecialFoods'])
Z([[7],[3,'routeData']])
Z([[8],'routeData',[[7],[3,'routeData']]])
Z([3,'destinationRoute'])
Z([[7],[3,'askData']])
Z([[8],'askData',[[7],[3,'askData']]])
Z([3,'destinationAsk'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'relevantList']],[[6],[[7],[3,'relevantList']],[3,'length']]],[[7],[3,'showRelevantList']]])
Z([3,'relevant-list'])
Z(z[51])
Z([[8],'title',[1,'热门笔记']])
Z([3,'commonTitle'])
Z([[9],[[9],[[9],[[8],'waterfallLeftList',[[7],[3,'waterfallLeftList']]],[[8],'waterfallRightList',[[7],[3,'waterfallRightList']]]],[[8],'adWidth3',[[7],[3,'adWidth3']]]],[[8],'isHasAd',[[7],[3,'isHasAd']]]])
Z([3,'waterfall'])
Z([[7],[3,'animation']])
Z([3,'https://pages.c-ctrip.com/you/livestream/lvpai_loading.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_5_1
}
function gz$gwx50_XC_5_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_5_2)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_5_2
__WXML_GLOBAL__.ops_cached.$gwx50_XC_5_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'options']]]])
Z([3,'toTraceSelectCity'])
Z([3,'componentDestination'])
Z([[7],[3,'options']])
Z([3,'10650008566'])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_5_2);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_5_2
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_5=true;
var x=['./pages/you/destinationpage/components/destination/destination.wxml','../../common/desTemplate/destinationBanner.wxml','../../common/desTemplate/destinationSquare.wxml','../../common/desTemplate/destinationTrainTicket.wxml','../../common/desTemplate/destinationHotel.wxml','../../common/desTemplate/localGuide.wxml','../../common/desTemplate/destinationStrategyBook.wxml','../../common/desTemplate/destinationGowhere.wxml','../../common/desTemplate/destinationTheme.wxml','../../common/desTemplate/destinationSpecialFoods.wxml','../../common/desTemplate/destinationRoute.wxml','../../common/desTemplate/destinationAsk.wxml','../../common/desTemplate/waterfall/waterfall.wxml','../../common/desTemplate/listCompilation.wxml','../../common/desTemplate/playLiveEatListComponent.wxml','../../common/desTemplate/template/commonTitle.wxml','../../common/desTemplate/compassGuideV2Component.wxml','./pages/you/destinationpage/destinationpage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_5_1()
var oZE=e_[x[0]].i
_ai(oZE,x[1],e_,x[0],3,2)
_ai(oZE,x[2],e_,x[0],4,2)
_ai(oZE,x[3],e_,x[0],5,2)
_ai(oZE,x[4],e_,x[0],6,2)
_ai(oZE,x[5],e_,x[0],7,2)
_ai(oZE,x[6],e_,x[0],8,2)
_ai(oZE,x[7],e_,x[0],9,2)
_ai(oZE,x[8],e_,x[0],10,2)
_ai(oZE,x[9],e_,x[0],11,2)
_ai(oZE,x[10],e_,x[0],12,2)
_ai(oZE,x[11],e_,x[0],13,2)
_ai(oZE,x[12],e_,x[0],14,2)
_ai(oZE,x[13],e_,x[0],15,2)
_ai(oZE,x[14],e_,x[0],16,2)
_ai(oZE,x[15],e_,x[0],17,2)
_ai(oZE,x[16],e_,x[0],18,2)
var x1E=_mz(z,'scroll-view',['bindscrolltolower',0,'scrollIntoView',1,'scrollY',1,'style',2],[],e,s,gg)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,4,e,s,gg)){o2E.wxVkey=1
var fGF=_v()
_(o2E,fGF)
var cHF=_oz(z,6,e,s,gg)
var hIF=_gd(x[0],cHF,e_,d_)
if(hIF){
var oJF=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
fGF.wxXCkey=3
hIF(oJF,oJF,fGF,gg)
gg.f=cur_globalf
}
else _w(cHF,x[0],24,16)
}
var f3E=_v()
_(x1E,f3E)
if(_oz(z,7,e,s,gg)){f3E.wxVkey=1
var cKF=_v()
_(f3E,cKF)
var oLF=_oz(z,9,e,s,gg)
var lMF=_gd(x[0],oLF,e_,d_)
if(lMF){
var aNF=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
cKF.wxXCkey=3
lMF(aNF,aNF,cKF,gg)
gg.f=cur_globalf
}
else _w(oLF,x[0],27,16)
}
var c4E=_v()
_(x1E,c4E)
if(_oz(z,10,e,s,gg)){c4E.wxVkey=1
var tOF=_v()
_(c4E,tOF)
var ePF=_oz(z,12,e,s,gg)
var bQF=_gd(x[0],ePF,e_,d_)
if(bQF){
var oRF=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
tOF.wxXCkey=3
bQF(oRF,oRF,tOF,gg)
gg.f=cur_globalf
}
else _w(ePF,x[0],31,16)
}
var h5E=_v()
_(x1E,h5E)
if(_oz(z,13,e,s,gg)){h5E.wxVkey=1
var xSF=_v()
_(h5E,xSF)
var oTF=_oz(z,15,e,s,gg)
var fUF=_gd(x[0],oTF,e_,d_)
if(fUF){
var cVF=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
xSF.wxXCkey=3
fUF(cVF,cVF,xSF,gg)
gg.f=cur_globalf
}
else _w(oTF,x[0],34,16)
}
var o6E=_v()
_(x1E,o6E)
if(_oz(z,16,e,s,gg)){o6E.wxVkey=1
var hWF=_mz(z,'ad-sdk',['height',17,'impId',1,'site',2,'width',3],[],e,s,gg)
_(o6E,hWF)
}
var c7E=_v()
_(x1E,c7E)
if(_oz(z,21,e,s,gg)){c7E.wxVkey=1
var oXF=_mz(z,'ad-sdk',['height',22,'impId',1,'site',2,'width',3],[],e,s,gg)
_(c7E,oXF)
}
var o8E=_v()
_(x1E,o8E)
if(_oz(z,26,e,s,gg)){o8E.wxVkey=1
var cYF=_v()
_(o8E,cYF)
var oZF=_oz(z,28,e,s,gg)
var l1F=_gd(x[0],oZF,e_,d_)
if(l1F){
var a2F=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
cYF.wxXCkey=3
l1F(a2F,a2F,cYF,gg)
gg.f=cur_globalf
}
else _w(oZF,x[0],47,21)
}
var l9E=_v()
_(x1E,l9E)
if(_oz(z,29,e,s,gg)){l9E.wxVkey=1
var t3F=_v()
_(l9E,t3F)
var e4F=_oz(z,31,e,s,gg)
var b5F=_gd(x[0],e4F,e_,d_)
if(b5F){
var o6F=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
t3F.wxXCkey=3
b5F(o6F,o6F,t3F,gg)
gg.f=cur_globalf
}
else _w(e4F,x[0],50,16)
}
var a0E=_v()
_(x1E,a0E)
if(_oz(z,32,e,s,gg)){a0E.wxVkey=1
var x7F=_v()
_(a0E,x7F)
var o8F=_oz(z,34,e,s,gg)
var f9F=_gd(x[0],o8F,e_,d_)
if(f9F){
var c0F=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
x7F.wxXCkey=3
f9F(c0F,c0F,x7F,gg)
gg.f=cur_globalf
}
else _w(o8F,x[0],53,16)
}
var tAF=_v()
_(x1E,tAF)
if(_oz(z,35,e,s,gg)){tAF.wxVkey=1
var hAG=_v()
_(tAF,hAG)
var oBG=_oz(z,37,e,s,gg)
var cCG=_gd(x[0],oBG,e_,d_)
if(cCG){
var oDG=_1z(z,36,e,s,gg) || {}
var cur_globalf=gg.f
hAG.wxXCkey=3
cCG(oDG,oDG,hAG,gg)
gg.f=cur_globalf
}
else _w(oBG,x[0],56,16)
}
var eBF=_v()
_(x1E,eBF)
if(_oz(z,38,e,s,gg)){eBF.wxVkey=1
var lEG=_v()
_(eBF,lEG)
var aFG=_oz(z,40,e,s,gg)
var tGG=_gd(x[0],aFG,e_,d_)
if(tGG){
var eHG=_1z(z,39,e,s,gg) || {}
var cur_globalf=gg.f
lEG.wxXCkey=3
tGG(eHG,eHG,lEG,gg)
gg.f=cur_globalf
}
else _w(aFG,x[0],59,16)
}
var bCF=_v()
_(x1E,bCF)
if(_oz(z,41,e,s,gg)){bCF.wxVkey=1
var bIG=_v()
_(bCF,bIG)
var oJG=_oz(z,43,e,s,gg)
var xKG=_gd(x[0],oJG,e_,d_)
if(xKG){
var oLG=_1z(z,42,e,s,gg) || {}
var cur_globalf=gg.f
bIG.wxXCkey=3
xKG(oLG,oLG,bIG,gg)
gg.f=cur_globalf
}
else _w(oJG,x[0],63,16)
}
var oDF=_v()
_(x1E,oDF)
if(_oz(z,44,e,s,gg)){oDF.wxVkey=1
var fMG=_v()
_(oDF,fMG)
var cNG=_oz(z,46,e,s,gg)
var hOG=_gd(x[0],cNG,e_,d_)
if(hOG){
var oPG=_1z(z,45,e,s,gg) || {}
var cur_globalf=gg.f
fMG.wxXCkey=3
hOG(oPG,oPG,fMG,gg)
gg.f=cur_globalf
}
else _w(cNG,x[0],66,16)
}
var xEF=_v()
_(x1E,xEF)
if(_oz(z,47,e,s,gg)){xEF.wxVkey=1
var cQG=_v()
_(xEF,cQG)
var oRG=_oz(z,49,e,s,gg)
var lSG=_gd(x[0],oRG,e_,d_)
if(lSG){
var aTG=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
cQG.wxXCkey=3
lSG(aTG,aTG,cQG,gg)
gg.f=cur_globalf
}
else _w(oRG,x[0],69,16)
}
var oFF=_v()
_(x1E,oFF)
if(_oz(z,50,e,s,gg)){oFF.wxVkey=1
var tUG=_mz(z,'view',['class',51,'id',1],[],e,s,gg)
var eVG=_v()
_(tUG,eVG)
var bWG=_oz(z,54,e,s,gg)
var oXG=_gd(x[0],bWG,e_,d_)
if(oXG){
var xYG=_1z(z,53,e,s,gg) || {}
var cur_globalf=gg.f
eVG.wxXCkey=3
oXG(xYG,xYG,eVG,gg)
gg.f=cur_globalf
}
else _w(bWG,x[0],76,32)
var oZG=_v()
_(tUG,oZG)
var f1G=_oz(z,56,e,s,gg)
var c2G=_gd(x[0],f1G,e_,d_)
if(c2G){
var h3G=_1z(z,55,e,s,gg) || {}
var cur_globalf=gg.f
oZG.wxXCkey=3
c2G(h3G,h3G,oZG,gg)
gg.f=cur_globalf
}
else _w(f1G,x[0],78,34)
var o4G=_mz(z,'cimage',['animation',57,'src',1],[],e,s,gg)
_(tUG,o4G)
_(oFF,tUG)
}
o2E.wxXCkey=1
f3E.wxXCkey=1
c4E.wxXCkey=1
h5E.wxXCkey=1
o6E.wxXCkey=1
o6E.wxXCkey=3
c7E.wxXCkey=1
c7E.wxXCkey=3
o8E.wxXCkey=1
l9E.wxXCkey=1
a0E.wxXCkey=1
tAF.wxXCkey=1
eBF.wxXCkey=1
bCF.wxXCkey=1
oDF.wxXCkey=1
xEF.wxXCkey=1
oFF.wxXCkey=1
oFF.wxXCkey=3
_(r,x1E)
oZE.pop()
oZE.pop()
oZE.pop()
oZE.pop()
oZE.pop()
oZE.pop()
oZE.pop()
oZE.pop()
oZE.pop()
oZE.pop()
oZE.pop()
oZE.pop()
oZE.pop()
oZE.pop()
oZE.pop()
oZE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4],x[5],x[6],x[7],x[8],x[9],x[10],x[11],x[12],x[13],x[14],x[15],x[16]],ic:[]}
d_[x[17]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx50_XC_5_2()
var o6G=_v()
_(r,o6G)
if(_oz(z,0,e,s,gg)){o6G.wxVkey=1
var l7G=_mz(z,'Component-destination',['bind:toTraceSelectCity',1,'id',1,'options',2,'pageId',3],[],e,s,gg)
_(o6G,l7G)
var a8G=_n('perinfo-protect-float')
_(o6G,a8G)
}
o6G.wxXCkey=1
o6G.wxXCkey=3
return r
}
e_[x[17]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/components/destination/destination.wxml'] = [$gwx50_XC_5, './pages/you/destinationpage/components/destination/destination.wxml'];else __wxAppCode__['pages/you/destinationpage/components/destination/destination.wxml'] = $gwx50_XC_5( './pages/you/destinationpage/components/destination/destination.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/destinationpage/destinationpage.wxml'] = [$gwx50_XC_5, './pages/you/destinationpage/destinationpage.wxml'];else __wxAppCode__['pages/you/destinationpage/destinationpage.wxml'] = $gwx50_XC_5( './pages/you/destinationpage/destinationpage.wxml' );
	;__wxRoute = "pages/you/destinationpage/components/destination/destination";__wxRouteBegin = true;__wxAppCurrentFile__="pages/you/destinationpage/components/destination/destination.js";define("pages/you/destinationpage/components/destination/destination.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../../@babel/runtime/helpers/defineProperty"),i=require("../../../../../cwx/cwx.js"),o=t(require("../../../common/common.js")),s=t(require("../../../../../cwx/ext/util.js")),n=t(require("../../../../../cwx/cpage/ubt_wx.js")),r=require("../../service/request"),d=[];Component({properties:{options:{type:Object,value:{}},pageId:{type:String,value:""}},data:{hrefId:"",optionHrefId:"",iphonexFlag:!1,bannerData:null,squareData:null,trainData:null,hotelData:null,localGuideData:null,weatherData:null,strategyData:null,gowhereData:null,specialFoods:null,themeData:null,routeData:null,askData:null,foodData:null,lat:0,lon:0,viewDistrictId:0,fromDistrictId:0,userLocationId:0,isCrhPage:0,searchLoad:!0,animation:"",pageLoad:!1,playLiveEatList:null,compassGuideModuleV2:null,listCompData:null,relevantList:[],listOffsetTop:0,waterfallLeftList:[],waterfallRightList:[],showDetail:!1,showRelevantList:!0,showHeaderTop:0,showLoading:!1,totalCount:0,windowHei:0,pagePara:{pageIndex:1,pageSize:10,sortDirection:0,sortType:9},siteObj:null,adWidth:694*s.default.systemInfo.windowWidth/750,adHeight:111*s.default.systemInfo.windowWidth/750,adWidth2:.16*s.default.systemInfo.windowWidth,adWidth3:s.default.systemInfo.windowWidth*(341/750),isHasAd:!1},windowHei:0,shareTitle:"",shareImage:"",_animation:"",_animationIndex:0,_animationIntervalId:0,attached:function(){var t=this,e=this.data.options;i.cwx.getSystemInfo({success:function(e){var a=e.windowHeight;wx.j("tFW"),console.log("windowsheight",a),t.windowHei=a,t.setData({windowHei:a})}}),console.log("page ---onLoad---",e),console.log("_global",i.__global),e.districtId&&t.setData({viewDistrictId:parseInt(e.districtId,10)}),e.viewDistrictId?t.setData({viewDistrictId:parseInt(e.viewDistrictId,10)}):console.log("pagenooption",t.viewDistrictId),e.fromDistrictId&&t.setData({fromDistrictId:parseInt(e.fromDistrictId,10)}),e.isCrhPage&&t.setData({isCrhPage:1}),e.hrefId&&t.setData({optionHrefId:e.hrefId&&e.hrefId.replace(/(^\s*)|(\s*$)/g,"")||""}),console.log("cwx.getCurrentPage()",i.cwx.getCurrentPage()),t.getIphoneFlag(),t.getInitData()},ready:function(){},methods:{searchLoad:function(t,e){wx.j("lId");var a=this;console.log("page ---onShow---"),console.log(a.data.viewDistrictId,a.data.fromDistrictId),console.log("fromSearch",e),e&&a.data.searchLoad&&(console.log("fromSearch"),a.setData({searchLoad:!1,viewDistrictId:t||0,relevantList:[],totalCount:0,pagePara:{pageIndex:1,pageSize:10,sortDirection:0,sortType:9}},(function(){wx.j("4m1"),a.getInitData()}))),a._animation=i.cwx.createAnimation({duration:500,timingFunction:"linear",delay:0,transformOrigin:"50% 50% 0"})},rotateAni:function(t){wx.j("dRE"),this._animation.rotate(120*t).step(),this.setData({animation:this._animation.export()})},getWXAdData:function(t){wx.j("Ai3"),this.setData({isHasAd:t.detail&&t.detail&&t.detail.adData.length>0||!1})},startAnimationInterval:function(){wx.j("M8Z");var t=this;t.rotateAni(++t._animationIndex),t._animationIntervalId=setInterval((function(){wx.j("Zkw"),t.rotateAni(++t._animationIndex)}),500)},stopAnimationInterval:function(){wx.j("2bm");this._animationIntervalId>0&&(clearInterval(this._animationIntervalId),this._animationIntervalId=0)},onHide:function(){console.log("page ---onHide---")},onUnload:function(){console.log("page ---onUnload---")},onPageScroll:function(t){for(var e=0;e<d.length;e++)t.scrollTop>d[e].moduleTop-this.windowHei&&(d[e].moduleIsShow=!0);this.destinationViewUbt()},getInitData:function(){wx.j("7Zl"),console.log("page ---getInitData---");var t=this;i.cwx.showLoading({title:"城市数据加载中",mask:!0}),t.data.isCrhPage?t.getInterfaceData():t.getUserLocation((function(){wx.j("mC5"),t.getInterfaceData(),console.log("来自tab并且请求定位")}))},onShareMessage:function(t){wx.j("8zv"),console.log("page ---onShareAppMessage---");var e=this.data.userLocationId,a=this.data.viewDistrictId,i=this.data.fromDistrictId;n.default.ubtTrace(102403,{pageId:this.data.pageId,actioncode:"c_share",locationGlobalID:e,departid:i,districtid:a}),this.setUbt("115303","gs_dst_home_Click_share","click",{});var o=this.shareTitle,s=this.shareImage,r=this.data.viewDistrictId,d=this.data.fromDistrictId,l=this.data.isCrhPage;return{image:s,title:o,url:l?"pages/you/destinationpage/destinationpage?isCrhPage="+l+"&viewDistrictId="+r+"&fromDistrictId="+d:"pages/you/destinationpage/destinationpage?viewDistrictId="+r}},searchScrollEleTop:function(t){wx.j("E5G");console.log("logic ---searchScrollEleTop---"),d=[],i.cwx.createSelectorQuery().selectAll(".destination-section").boundingClientRect((function(t){wx.j("qeW"),t&&t.forEach((function(t){wx.j("mcU");var e={moduleTop:t.top,moduleName:t.dataset.modulename,moduleIsShow:!1,moduleHasView:!1};d.push(e)}))})).exec((function(){return wx.j("0wt"),console.log("moduleListToTop",d),t&&t()}))},getIsInsight:function(){wx.j("SVr");console.log("logic ---getIsInsight---");for(var t=0;t<d.length;t++)d[t].moduleTop<this.windowHei&&(d[t].moduleIsShow=!0);this.destinationViewUbt()},getIphoneFlag:function(){wx.j("IDK");console.log("logic ---getIphoneFlag---"),console.log("isIphoneX",o.default.isIphoneX()),o.default.isIphoneX()?this.setData({iphonexFlag:!0}):this.setData({iphonexFlag:!1})},getSiteType:function(t){wx.j("JI2");var e="";switch(t){case 0:e="";break;case 1:e="POICOUNTRY";break;case 2:e="POIPROVINCE";break;case 3:e="POICITY";break;case 4:e="POISCENIC";break;case 5:e="POILOCATION";break;case 6:e="POITRADINGAREA";break;case 7:e="POITOWN";break;default:e=""}return e},getInterfaceData:function(t){wx.j("IdJ");var e=this,a={data:JSON.stringify({districtId:e.data.viewDistrictId,locatedDistrictId:e.data.userLocationId,departDistrictId:e.data.userLocationId,location:e.data.lat||e.data.lon?{latitude:e.data.lat,longitude:e.data.lon}:{}}),serviceName:"DestinationCoreService.getDestEntrance"};console.log("**********请求参数:",a);var o=e.data.optionHrefId;i.cwx.request({url:"/restapi/soa2/17916/json/invokeOnDemand",data:a,success:function(t){var a;if(wx.j("mf3"),200===t.statusCode&&t.data)if(t.data.responseStatus?a=t.data.responseStatus.ack:t.data.ResponseStatus&&(a=t.data.ResponseStatus.Ack),"Success"===a){var s=JSON.parse(t.data.data);e.setData({routeData:null,strategyData:null,squareData:null,askData:null,localGuideData:null,weatherData:null,siteObj:null,playLiveEatList:null,compassGuideModuleV2:null},(function(){wx.j("ISX"),console.log("logic ---getDistrictPageGetData---",s);var t="",a="";(s=s.destPage||{}).head&&s.head.district&&(t=s.head.district.districtType,a=s.head.district.districtId),e.setData({residentId:s.head&&s.head.residentDistrictId?s.head.residentDistrictId:null,bannerData:{districtInfo:s.head&&s.head.district?s.head.district:null},siteObj:{siteId:a||null,siteType:e.getSiteType(t||null)},viewDistrictId:a||null}),s.templateList&&s.templateList.length>0&&s.templateList.forEach((function(t){if(wx.j("d6P"),"destHead"==t.moduleType){var a="",i="";t.headModule&&t.headModule.district&&(a=t.headModule.district.districtType,i=t.headModule.district.districtId),e.setData({siteObj:{siteId:i||null,siteType:e.getSiteType(a||null)}})}if("weather"==t.moduleType&&e.setData({bannerData:{districtInfo:s.head&&s.head.district?s.head.district:null,weatherInfo:t.weatherInfo}}),"weather"==t.moduleType&&t.weatherInfo&&e.setData({weatherData:t}),"entries"==t.moduleType&&t.template1&&e.setData({squareData:{list:t.template1.itemList,indicatorDots:t.template1.itemList.length>5,autoplay:!1,displayitem:1,vertical:!1,circular:!1,interval:2e3,duration:500,previousMargin:0,nextMargin:0,indicatorColor:"rgba(0,0,0,.14)",indicatorActiveColor:"rgba(0,0,0,.5)",current:0}}),"compassGuideV2"==t.moduleType){var o=t.compassGuideModuleV2||{},n=o.guideDetail;if(n&&n.guideList.length>1){for(var r=n.guideList,d=[],l=[],c=0;c<r.length;c++)0===c||1===c?d.push(r[c]):l.push(r[c]);o.guideDetail.guideListBig=d,o.guideDetail.guideListSmall=l,e.setData({compassGuideModuleV2:o})}}if("localGuide"==t.moduleType){var u=t.template3.subTemplateType;e.setData({localGuideData:{subTemplateType:u,subTemplate:t.template3["subTemplate"+u],weather:e.data.weatherData}})}if("pocketBook"==t.moduleType&&e.setData({strategyData:{hasGuide:!(!t.pocketbookInfo||!t.pocketbookInfo.url),guideSchema:t.pocketbookInfo.url}}),"hotRecommend"==t.moduleType){var g=t.hotRecommendModule&&t.hotRecommendModule.hotRecommendTabList;g&&e.setData({playLiveEatList:{tabIndex:0,data:g}})}if("ranking"==t.moduleType&&e.setData({listCompData:{catalog:t.template4.tabList,detail:t.template4.subTemplate,currentTagOne:0,currentTagTwo:0,currentTagThree:0,currentFirstmodulecode:0,currentSecModuleCode:t.template4.tabList[0].subTabList[0].tabId,isNotEmpty:!0,currentPrimaryCode:"",isLoading:!1}}),"itinerary"==t.moduleType&&t.template5&&e.setData({routeData:t.template5}),"askAndAnswer"==t.moduleType&&t.askAndAnswerInfo){var p={};p.totalCount=t.askAndAnswerInfo.itemList.length,p.sightAskItemBOS=t.askAndAnswerInfo.itemList,p.moreInfo=t.askAndAnswerInfo.moreInfo,e.setData({askData:p})}})),o||i.cwx.hideLoading(),e.shareTitle=s.shareInfo&&s.shareInfo.title,e.shareImage=s.shareInfo&&s.shareInfo.coverImage,e.searchScrollEleTop((function(){wx.j("sGn"),e.getIsInsight()}))}))}else o||i.cwx.hideLoading(),n.default.ubtTrace(102403,{pageId:e.data.pageId,err_info:"res.data.responseStatus.ack error"});else o||i.cwx.hideLoading(),n.default.ubtTrace(102403,{pageId:e.data.pageId,err_info:'res.statusCode !=== 200 or res.data = "undefined"'});setTimeout((function(){wx.j("eFa");var t={districtId:e.data.viewDistrictId,groupChannelCode:"tourphoto_all",imageCutType:1,lat:e.data.lat,lon:e.data.lon,locatedDistrictId:e.data.userLocationId,type:0,pagePara:e.data.pagePara};e.getRelatedRecommend(t),setTimeout((function(){wx.j("N9D"),e.setUbt("115185","gs_dst_home_Browse","browse",{})}),0)}),100)},fail:function(t){wx.j("JH6"),console.log(t),setTimeout((function(){wx.j("u8t"),e.setUbt("115185","gs_dst_home_Browse","browse",{})}),0)}}),console.log("===================================="),console.log(e.data),console.log("====================================")},_scrolltolower:function(t){wx.j("jXh");var e,a=this,i=a.data,o=i.pagePara,s=i.totalCount,n=i.showLoading;e={pageIndex:o.pageIndex+1,pageSize:o.pageSize,sortDirection:o.sortDirection,sortType:o.sortType};var r={districtId:a.data.viewDistrictId,groupChannelCode:"tourphoto_all",imageCutType:1,lat:a.data.lat,lon:a.data.lon,locatedDistrictId:a.data.userLocationId,type:0,pagePara:e};o.pageIndex*o.pageSize<s&&(n||a.setData({showLoading:!0},(function(){wx.j("KOi"),a.startAnimationInterval(),a.getRelatedRecommend(r),a.setData({pagePara:e,showLoading:!1},(function(){wx.j("Wrs"),a.stopAnimationInterval()}))})))},getRelatedRecommend:function(t){wx.j("XrS");var e=this,a=e.data.relevantList,i=[];(0,r.relatedRecommend)(t,(function(s){if(wx.j("N8n"),o.default.checkResponseAck(s)&&!s.data.result){var n=s.data.resultList,r=s.data.totalCount;if(n&&n.length){var d=[];n.forEach((function(t,e){wx.j("kAx");var a={},i=t.article;a.articleId=i.articleId;var o={};o.url=i.images&&i.images[0]?i.images[0].dynamicUrl:"",o.width=i.images&&i.images[0]?i.images[0].width:"",o.height=i.images&&i.images[0]?i.images[0].height:"",a.image=o;var s={};s.nickName=i.author?i.author.nickName:"",s.avatUrl=i.author&&i.author.coverImage?i.author.coverImage.dynamicUrl:"",s.identityType=!(!i.author||!i.author.identityType)&&i.author.identityType,a.author=s,a.tag=i.topics&&i.topics[0]?i.topics[0].topicName:"",a.poiName=i.pois&&i.pois[0]?i.pois[0].poiName:"",a.title=i.articleTitle,a.praiseCount=i.likeCount,a.isVideo=i.hasVideo?i.hasVideo:"",a.isVip=i.author&&i.author.isVip?i.author.isVip:"",a.isLike=i.isLike,a.itemIndex=e,d.push(a)})),i=d}else i=i;a=a.concat(i),e.setData({relevantList:a,totalCount:r},(function(){wx.j("Tc7"),e.getWaterFallList(t)}))}}))},getWaterFallList:function(t){wx.j("uCf");var e=this,a=e.data.relevantList||[],o=[],s=[],n=0,r=0;a.forEach((function(t,a){wx.j("1UX"),t.image.width||(t.image.width=341),t.image.height||(t.image.height=341);var i=341/t.image.width*t.image.height;i=parseInt(i),t.image.picWidth=341,t.image.picHeight=i,i<300&&(t.image.picHeight=300),n<=r?(o.push(t),n+=e.getWarterFallPicHeight(i)):(s.push(t),r+=e.getWarterFallPicHeight(i))})),e.setData({waterfallLeftList:o,waterfallRightList:s},(function(){wx.j("syA"),e.getListOffsetTop(),e.setUbt("133124","gs_dst_home_Show_tripshoot_flow","view",{pageindex:t.pagePara&&t.pagePara.pageIndex});var a=e.data,o=a.optionHrefId,s=a.pageLoad;t.pagePara&&1===t.pagePara.pageIndex&&o&&(i.cwx.hideLoading(),s||setTimeout((function(){wx.j("yYf"),e.setData({hrefId:o||"",pageLoad:!0})}),100))}))},getListOffsetTop:function(){wx.j("NLG");var t=this,e=i.cwx.createSelectorQuery(),a=t.data.relevantList,o=t.data.showDetail,s=t.data.showRelevantList,n=0,r=t.data.showHeaderTop;o&&a&&0!=a.length&&a&&a.length&&s&&i.cwx.createSelectorQuery().selectViewport().scrollOffset((function(a){wx.j("hHF"),n=a.scrollTop||0,e.select("#relevant-list").boundingClientRect(),e.exec((function(e){wx.j("Tml");var a=0;e&&e.length&&(a=e[0].top);var i=n+a;i-=r,t.setData({listOffsetTop:i})}))})).exec()},getWarterFallPicHeight:function(t){wx.j("G33");return(t>600?600:t<300?300:t)+52+58+24},jumpToDetail:function(t){wx.j("RA7");var e=t.currentTarget.dataset.id,a=t.currentTarget.dataset.type,o=t.currentTarget.dataset.index;if("waterfall"==a){if(n.default.ubtTrace("c_gs_tripshoot_detail_relatedarticle",{articleId:this.data.articleId,relatedArticlePosition:o.toString(),relatedArticleId:e.toString()}),o)if(-1!==o.indexOf("左")){var s=o.replace("左","")||"0";o="左"+(parseInt(s)+1)}else if(-1!==o.indexOf("右")){var r=o.replace("右","")||"0";o="右"+(parseInt(r)+1)}var d=this.data.pagePara;this.setUbt("133125","gs_dst_home_Click_tripshoot","click",{articleId:e.toString(),articlePostion:o.toString(),pageindex:d.pageIndex})}var l="/pages/you/lvpai/detail/detail?fromDetail=1&articleId="+e;i.cwx.navigateTo({url:l})},toPraise:function(t){},toguideBook:function(t){wx.j("Sfh");var e=this.data.strategyData.guideSchema;i.cwx.navigateTo({url:e})},jumpTemperatureUrl:function(t){wx.j("mw7");var e=t.currentTarget.dataset.url;this.commonJumpUrl(e)},commonJumpUrl:function(t){wx.j("2se"),t&&(/^https?:\/\//i.test(t)?i.cwx.component.cwebview({data:{url:encodeURIComponent(t),shareData:{path:encodeURIComponent(t)}}}):i.cwx.navigateTo({url:t}))},goToLgAMore:function(t){wx.j("MRD");var e=t.currentTarget.dataset&&t.currentTarget.dataset.jumpurl||"",a=t.currentTarget.dataset.subtemplatetype;this.setUbt("115267","gs_dst_home_Click_guide_topic","click",{subtemplatetype:2==a?"A":1==a?"B":"C",itemPosition:"more"}),this.commonJumpUrl(e)},goToLgADetail:function(t){wx.j("j0Q");var e=t.currentTarget.dataset,a=e.url,i=e.idx,o=e.subtemplatetype,s=e.itemid;this.setUbt("115267","gs_dst_home_Click_guide_topic","click",{subtemplatetype:2==o?"A":1==o?"B":"C",itemPosition:parseInt(i||0)+1,itemId:s}),this.commonJumpUrl(a)},goToLgBMore:function(t){wx.j("EiH");var e=t.currentTarget.dataset,a=e.url,i=e.subtemplatetype;this.setUbt("115267","gs_dst_home_Click_guide_topic","click",{subtemplatetype:2==i?"A":1==i?"B":"C",itemPosition:"more"}),this.commonJumpUrl(a)},goToLgBSection1Deatil:function(t){wx.j("Gqp");var e=t.currentTarget.dataset,a=e.url,i=e.idx,o=e.subtemplatetype,s=e.itemid;this.setUbt("115267","gs_dst_home_Click_guide_topic","click",{subtemplatetype:2==o?"A":1==o?"B":"C",itemPosition:parseInt(i||0)+1,itemId:s}),this.commonJumpUrl(a)},goToLgBSection2Deatil:function(t){wx.j("oN6");var e=t.currentTarget.dataset,a=e.url,i=e.idx,o=e.subtemplatetype,s=e.itemid;this.setUbt("115267","gs_dst_home_Click_guide_topic","click",{subtemplatetype:2==o?"A":1==o?"B":"C",itemPosition:parseInt(i||0)+1,itemId:s}),this.commonJumpUrl(a)},tabPlayClick:function(t){var e;wx.j("rrC");var i=t.currentTarget.dataset,o=i.itemtype,s=i.idx,n=this.data.playLiveEatList;if(n.data[s].hotRecommendItemList&&n.data[s].hotRecommendItemList.length>0)this.setData(a({},"playLiveEatList.tabIndex",s));else{this.setData((a(e={},"playLiveEatList.tabIndex",s),a(e,"playLiveEatList.loading",!0),e));var d=this,l={data:JSON.stringify({districtId:d.data.viewDistrictId,type:o,locatedDistrictId:d.data.userLocationId,location:{latitude:d.data.lat,longitude:d.data.lon}}),serviceName:"DestinationCoreService.getHotRecommendModuleDetail"};(0,r.getRankingModuleDetail)(l,(function(t){wx.j("3yZ");var e,a=d.data.playLiveEatList;if(a.loading=!1,t.data)if(t.data.responseStatus?e=t.data.responseStatus.ack:t.data.ResponseStatus&&(e=t.data.ResponseStatus.Ack),"Success"===e&&t.data.data){var i=JSON.parse(t.data.data);i.detail?(a.data[s]=i.detail,a.tabIndex=s,d.setData({playLiveEatList:a})):(a.data[s]=[],a.tabIndex=s,d.setData({playLiveEatList:a}))}else d.setData({playLiveEatList:a});else d.setData({playLiveEatList:a})}))}},tabGuideClickGo:function(t){wx.j("zZS");var e=t.currentTarget.dataset.h5url;this.checkHrefGo(e)},tabPlayClickGo:function(t){wx.j("2Sw");var e=t.currentTarget.dataset.h5url;this.checkHrefGo(e)},tapTagLv1:function(t){var e;wx.j("UG1");var i=this,o=t.currentTarget.dataset._data;this.setData((a(e={},"listCompData.currentTagOne",t.currentTarget.dataset.idx),a(e,"listCompData.currentTagTwo",0),a(e,"listCompData.currentTagThree",0),a(e,"listCompData.currentFirstmodulecode",t.currentTarget.dataset.idx),a(e,"listCompData.currentSecModuleCode",o.subTabList[0].tabId),a(e,"listCompData.isLoading",!0),e));var s={data:JSON.stringify({districtId:i.data.viewDistrictId,sectionId:o.subTabList[0].tabId,locatedDistrictId:i.data.userLocationId,location:{latitude:i.data.lat,longitude:i.data.lon}}),serviceName:"DestinationCoreService.getRankingModuleDetail"},n=t.currentTarget.dataset.itemtype;i.setUbt("133121","gs_dst_home_Click_htl_sight_rst","click",{tabname:n}),(0,r.getRankingModuleDetail)(s,(function(t){wx.j("GMt");var e,o,s=JSON.parse(t.data.data).detail;s?(i.setData((a(e={},"listCompData.detail",s),a(e,"listCompData.isNotEmpty",!0),a(e,"listCompData.isLoading",!1),e)),console.log(i.data.listCompData)):i.setData((a(o={},"listCompData.isNotEmpty",!1),a(o,"listCompData.isLoading",!1),o))}))},tapTagLv2:function(t){var e;wx.j("rpR");var i=this,o=t.currentTarget.dataset._data;this.setData((a(e={},"listCompData.currentTagTwo",t.currentTarget.dataset.idx),a(e,"listCompData.currentTagThree",0),a(e,"listCompData.currentSecModuleCode",o.tabId),a(e,"listCompData.isLoading",!0),e));var s={data:JSON.stringify({districtId:i.data.viewDistrictId,sectionId:o.tabId,locatedDistrictId:i.data.userLocationId,location:{latitude:i.data.lat,longitude:i.data.lon}}),serviceName:"DestinationCoreService.getRankingModuleDetail"},n=t.currentTarget.dataset,d=n.itemtype,l=n.tabrankname,c=n.idx;i.setUbt("133122","gs_dst_home_Click_poi_ranktab","click",{tabname:d,tabrankName:l,tabrankPosition:parseInt(c||0)+1}),(0,r.getRankingModuleDetail)(s,(function(t){wx.j("Usn");var e,o,s=JSON.parse(t.data.data).detail;s?(i.setData((a(e={},"listCompData.detail",s),a(e,"listCompData.isNotEmpty",!0),a(e,"listCompData.isLoading",!1),e)),console.log(i.data.listCompData)):i.setData((a(o={},"listCompData.isNotEmpty",!1),a(o,"listCompData.isLoading",!1),o))}))},tapTagLv3:function(t){wx.j("LxZ"),this.setData(a({},"listCompData.currentTagThree",t.currentTarget.dataset.idx))},checkHrefGo:function(t){wx.j("xEF"),t&&t&&(/^https?:\/\//i.test(t)?i.cwx.component.cwebview({data:{url:encodeURIComponent(t),shareData:{path:encodeURIComponent(t)}}}):i.cwx.navigateTo({url:t}))},tapTagLv3More:function(t){wx.j("x2R");var e=t.currentTarget.dataset,a=e.itemtype,i=e.tabrankname,o=e.idx2,s=e.moreurl;this.setUbt("133123","gs_dst_home_Click_poidetail","click",{tabname:a,tabrankName:i,tabrankPosition:parseInt(o||0)+1,itemPosition:"more"}),this.checkHrefGo(s)},_goToCommentListDetail:function(t){wx.j("hMr");var e=t.currentTarget.dataset.commentlistdata,a=e&&e.jumpUrl||"",i=t.currentTarget.dataset,o=i.itemtype,s=i.tabrankname,n=i.idx,r=i.idx2;this.setUbt("133123","gs_dst_home_Click_poidetail","click",{tabname:o,tabrankName:s,tabrankPosition:parseInt(r||0)+1,itemPosition:parseInt(n||0)+1}),this.checkHrefGo(a)},_seeMore:function(t){wx.j("mXC");var e=t.currentTarget.dataset,a=e.itemtype,i=e.tabrankname,o=e.idx2;this.setUbt("133123","gs_dst_home_Click_poidetail","click",{tabname:a,tabrankName:i,tabrankPosition:parseInt(o||0)+1,itemPosition:"more"}),this.checkHrefGo(e.moreurl)},_goToLineDetail:function(t){wx.j("Q6j");var e=t.currentTarget.dataset,a=e.itemtype,i=e.tabrankname,o=e.idx,s=e.idx2;this.setUbt("133123","gs_dst_home_Click_poidetail","click",{tabname:a,tabrankName:i,tabrankPosition:parseInt(s||0)+1,itemPosition:parseInt(o||0)+1}),this.checkHrefGo(e.url)},_refresh:function(){wx.j("NYP");var t=this;t.setData(a({},"listCompData.isLoading",!0));var e={districtId:t.data.viewDistrictId,primaryCode:t.data.listCompData.currentPrimaryCode,tab1:t.data.listCompData.currentFirstmodulecode,tab2:t.data.listCompData.currentSecModuleCode,head:{sysCode:"30"}};(0,r.getRankingModule)(e,(function(e){var i,o;(wx.j("WqP"),e.data.detail&&e.data.detail.mixTemplateData)?(t.setData((a(i={},"listCompData.ranking",e.data),a(i,"listCompData.detail",JSON.parse(e.data.detail.mixTemplateData)),a(i,"listCompData.templateData",JSON.parse(JSON.parse(e.data.detail.mixTemplateData).templateData)),a(i,"listCompData.isNotEmpty",!0),a(i,"listCompData.isLoading",!1),i)),console.log(t.data.listCompData)):t.setData((a(o={},"listCompData.isNotEmpty",!1),a(o,"listCompData.isLoading",!1),o))}))},_goToRouteMore:function(t){wx.j("6AG");var e=t.currentTarget.dataset.moreurl;this.setUbt("133091","gs_dst_home_Click_route","click",{itemPosition:"more"}),this.checkHrefGo(e)},_goToRouteDetail:function(t){wx.j("5fW");var e=t.currentTarget.dataset,a=e&&e.jumpurl||"",i=e.itemid,o=e.itemindex;this.setUbt("133091","gs_dst_home_Click_route","click",{itemId:i,itemPosition:parseInt(o||0)+1}),this.checkHrefGo(a)},toAskDetail:function(t){wx.j("CFr");var e=t.currentTarget.dataset,a=e.detailUrl,i=e.itemid,o=e.itemindex;this.setUbt("133092","gs_dst_home_Click_ask","click",{itemId:i,itemPosition:parseInt(o||0)+1}),this.checkHrefGo(a)},toAskList:function(t){wx.j("FDN");var e=t.currentTarget.dataset.moreurl;this.setUbt("133092","gs_dst_home_Click_ask","click",{itemPosition:"more"}),this.checkHrefGo(e)},dealTrainData:function(t){wx.j("f9j");if(console.log("traindata",t),t&&t.transfer)return{iconUrl:t.transfer.split(",")[0],iconWidth:2*t.transfer.split(",")[1],iconHeight:2*t.transfer.split(",")[2],destStationName:t.destStationName,duration:t.duration,fromStationName:t.fromStationName,price:t.price,routeSchema:t.routeSchema,trainCount:t.trainCount,icon:t.icon}},getUserLocation:function(t){wx.j("tgu");var e=this;console.log("logic ---getUserLocationSuccess---");var a=e.data.viewDistrictId;i.cwx.locate.startGetCtripCity((function(i){if(wx.j("e0h"),i){if(!i.error&&i.data)return console.log("logic ---getUserLocationSuccess---",i),console.log({"getUserLocation---longitude经度---":i.data.CityLatitude,"getUserLocation---latitude纬度---":i.data.CityLongitude}),e.setData({lat:i.data.CityLatitude,lon:i.data.CityLongitude,viewDistrictId:a||(i.data.DistrictId?i.data.DistrictId:2),userLocationId:i.data.DistrictId?i.data.DistrictId:2}),t&&t();console.log("logic ---getUserLocationFailure---");var o={},s=(new Date).getTime();return(!o||s>(o.time||0))&&(o={}),e.setData({lat:o.lat||0,lon:o.lon||0,viewDistrictId:a||(o.viewDistrictId||null),userLocationId:o.userLocationId||null}),n.default.ubtTrace(102403,{pageId:e.data.pageId,err_info:'cwx.locate.startGetCtripCity resp.error or resp.data = "undefined"'}),t&&t()}n.default.ubtTrace(102403,{pageId:e.data.pageId,err_info:'resp = "undefined"'})}),"destination-place",null,2500)},toSearch:function(t){wx.j("eOd"),this.setUbt("115238","gs_dst_home_Click_search","click",{}),this.checkHrefGo("/pages/search/search")},toSelectCity:function(t){wx.j("ciC");var e;console.log("click ---toSelectCity---",t),e=this.data.isCrhPage?"/pages/you/place/searchcity/searchcity?isCrhPage=1&fromDistrictId="+this.data.fromDistrictId+"&fromPage="+encodeURIComponent("/pages/you/destinationpage/destinationpage"):"/pages/you/place/searchcity/searchcity?fromPage="+encodeURIComponent("/pages/you/destinationpage/destinationpage"),this.setUbt("115294","gs_dst_home_Click_changecity","click",{}),this.checkHrefGo(e),this.setData({searchLoad:!0})},toTraceSelectCity:function(t){wx.j("23I");console.log("click ---toTraceSelectCity---",t),n.default.ubtTrace(102403,{pageId:this.data.pageId,actioncode:"c_changecity",departid:t}),this.setData({relevantList:[],listCompData:null})},toDifferChannel:function(t){wx.j("Z2t");console.log("click ---toDifferChannel---",t),console.log("click ---toDifferChannelSchema---",t.currentTarget.dataset.channelinfo);var e=t.currentTarget.dataset.channelinfo,a=t.currentTarget.dataset,o=a.ubtname,s=a.ubtindex,n=e&&e.jumpUrl||"",r=e&&(e.type?e.type:null)||null,d=e&&(e.appid?e.appid:null)||null;if(this.setUbt("115233","gs_dst_home_Click_gongge","click",{itemName:o,itemPosition:parseInt(s||0)+1}),n){if(d)i.cwx.navigateToMiniProgram({appId:d,path:n});else if(2===r||6===r||7===r||8===r)i.cwx.navigateTo({url:n});else if(/^https?:\/\//i.test(n)){console.log("httpsUrl");e&&e.title;i.cwx.component.cwebview({data:{url:encodeURIComponent(n)}})}else i.cwx.navigateTo({url:n});this.destinationBindUbt(t)}},toBuyTrainTicket:function(t){wx.j("TGf");console.log("click ---toBuyTrainTicket---",t);var e=t.currentTarget.dataset.ticketschema;this.checkHrefGo(e),this.destinationBindUbt(t)},toHotelDetail:function(t){wx.j("Ol3");console.log("click ---toHotelDetail---",t),console.log("click ---HotelDetailTitle---",t.currentTarget.dataset.hoteldetail);var e=t.currentTarget.dataset.hoteldetail;this.checkHrefGo(e),this.destinationBindUbt(t)},toViewMoreHotel:function(t){wx.j("y0x");console.log("click ---toViewMoreHotel---",t);var e=t.currentTarget.dataset.moreschema;this.checkHrefGo(e),this.destinationBindUbt(t)},toViewStrategyBook:function(t){wx.j("uN5");console.log("click ---toViewStrategyBook---",t),this.setUbt("115267","gs_dst_home_Click_guide_topic","click",{subtemplatetype:"C",itemPosition:"more"}),this.destinationBindUbt(t)},toMorePlace:function(t){wx.j("eDG");console.log("click ---toMorePlace---",t);var e=t.currentTarget.dataset.moreschema;this.checkHrefGo(e)},toPlaceDetail:function(t){wx.j("cxM");console.log("click ---toPlaceDetail---",t),this.checkHrefGo(t.currentTarget.dataset.sightschema),this.destinationBindUbt(t)},toSpecialFoodDetail:function(t){wx.j("2xs"),console.log("---------",t.currentTarget.dataset.fooddetailschema),console.log(t.currentTarget.dataset.fooddetailschema);this.checkHrefGo(t.currentTarget.dataset.fooddetailschema),this.destinationBindUbt(t)},toMoreTheme:function(t){wx.j("Nhn");console.log("click ---toMoreTheme---",t)},toThemeDetail:function(t){wx.j("nEN");console.log("click ---toThemeDetail---",t),this.destinationBindUbt(t)},toFoodDetail:function(t){wx.j("uBk");console.log("click ---toFoodDetail---",t),this.destinationBindUbt(t)},destinationBindUbt:function(t){wx.j("Q6b");console.log("ubt ---destinationBindUbt---",t);var e=t.currentTarget.dataset,a=this.data.userLocationId,i=this.data.viewDistrictId,o=this.data.fromDistrictId,s=e.ubttitle,r=e.ubtitemid,d=e.ubtname;n.default.ubtTrace(102403,{pageId:this.data.pageId,actioncode:"c_click",locationGlobalID:a,departid:o,districtid:i,item_type:s,item_id:r,item_name:d})},setUbt:function(t,a,i,o){wx.j("OCB");var s=this.data,r=s.userLocationId,d=s.viewDistrictId,l=s.residentId;n.default.ubtTrace(t,e({type:function(){wx.j("N0P");return l==d?"2":r==d?"1":"0"}(),pageId:this.data.pageId,residentId:l,actiontype:i,actioncode:a,locationGlobalId:r,districtId:d},o||{}))},destinationViewUbt:function(){wx.j("gJl");console.log("ubt ---destinationViewUbt---");for(var t=0;t<d.length;t++)if(d[t].moduleIsShow&&!d[t].moduleHasView){d[t].moduleHasView=!0;var e=this.data.userLocationId,a=this.data.viewDistrictId,i=this.data.fromDistrictId,o=d[t].moduleName;n.default.ubtTrace(102403,{pageId:this.data.pageId,actioncode:"c_view",locationGlobalID:e,departid:i,districtid:a,item_type:o})}}}});
},{isPage:false,isComponent:true,currentFile:'pages/you/destinationpage/components/destination/destination.js'});require("pages/you/destinationpage/components/destination/destination.js");;__wxRoute = "pages/you/destinationpage/destinationpage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/you/destinationpage/destinationpage.js";define("pages/you/destinationpage/destinationpage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js");e.cwx.config.init(),(0,e.CPage)({pageId:"10650008566",checkPerformance:!0,data:{options:null},onLoad:function(e){this.setData({options:e})},onShow:function(){var t=this.selectComponent("#componentDestination"),n=e.cwx.getStorageSync("SEARCHCITYCITYID_DESTINATIONPAGE"),o=this.data.viewDistrictId;n&&e.cwx.removeStorageSync("SEARCHCITYCITYID_DESTINATIONPAGE"),t.searchLoad&&t.searchLoad(n||o,!!n)},onShareAppMessage:function(e){var t=this.selectComponent("#componentDestination"),n=t.onShareMessage&&t.onShareMessage();return{imageUrl:n.image,title:n.title,path:n.url}},toTraceSelectCity:function(e){wx.j("Uzr");var t=this.selectComponent("#componentDestination");t.toTraceSelectCity&&t.toTraceSelectCity(e)}});
},{isPage:true,isComponent:true,currentFile:'pages/you/destinationpage/destinationpage.js'});require("pages/you/destinationpage/destinationpage.js");$gwx50_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_6 || [];
function gz$gwx50_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_6=true;
var x=['./pages/you/lvpai/detail/detail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/lvpai/detail/detail.wxml'] = [$gwx50_XC_6, './pages/you/lvpai/detail/detail.wxml'];else __wxAppCode__['pages/you/lvpai/detail/detail.wxml'] = $gwx50_XC_6( './pages/you/lvpai/detail/detail.wxml' );
	;__wxRoute = "pages/you/lvpai/detail/detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/you/lvpai/detail/detail.js";define("pages/you/lvpai/detail/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../cwx/cwx.js");(0,t.CPage)({onLoad:function(r){var a=Object.keys(r),c="";a.forEach((function(t,a){wx.j("lVx");var i=r[t];if("[object Object]"==Object.prototype.toString.call(i)){var l=e({},i);try{i=JSON.stringify(l)}catch(e){i=r[t]}}c=c+(0===a?"?":"&")+t+"="+i})),t.cwx.sendUbtByPage.ubtDevTrace("lvpai_detail",!0),t.cwx.redirectTo({url:"/pages/ugc/lvpai/detail/detail"+c})}});
},{isPage:true,isComponent:true,currentFile:'pages/you/lvpai/detail/detail.js'});require("pages/you/lvpai/detail/detail.js");$gwx50_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_7 || [];
function gz$gwx50_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share_img_wrap'])
Z([[2,'>'],[[7],[3,'swiper_current']],[1,0]])
Z([[2,'<'],[[7],[3,'swiper_current']],[[2,'-'],[[6],[[7],[3,'shareImages']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_7=true;
var x=['./pages/you/lvpai/shareImage/shareImage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_7_1()
var bAH=_n('view')
_rz(z,bAH,'class',0,e,s,gg)
var oBH=_v()
_(bAH,oBH)
if(_oz(z,1,e,s,gg)){oBH.wxVkey=1
}
var xCH=_v()
_(bAH,xCH)
if(_oz(z,2,e,s,gg)){xCH.wxVkey=1
}
oBH.wxXCkey=1
xCH.wxXCkey=1
_(r,bAH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/lvpai/shareImage/shareImage.wxml'] = [$gwx50_XC_7, './pages/you/lvpai/shareImage/shareImage.wxml'];else __wxAppCode__['pages/you/lvpai/shareImage/shareImage.wxml'] = $gwx50_XC_7( './pages/you/lvpai/shareImage/shareImage.wxml' );
	;__wxRoute = "pages/you/lvpai/shareImage/shareImage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/you/lvpai/shareImage/shareImage.js";define("pages/you/lvpai/shareImage/shareImage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../cwx/cwx.js");r.cwx.config.init(),(0,r.CPage)({checkPerformance:!0,onLoad:function(c){var a=Object.keys(c),t="";a.forEach((function(r,a){wx.j("f6H");var i=c[r];if("[object Object]"==Object.prototype.toString.call(i)){var o=e({},i);try{i=JSON.stringify(o)}catch(e){i=c[r]}}t=t+(0===a?"?":"&")+r+"="+i})),r.cwx.sendUbtByPage.ubtDevTrace("lvpai_shareimage",!0),r.cwx.redirectTo({url:"/pages/ugc/lvpai/shareImage/shareImage"+t})}});
},{isPage:true,isComponent:true,currentFile:'pages/you/lvpai/shareImage/shareImage.js'});require("pages/you/lvpai/shareImage/shareImage.js");$gwx50_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_8 || [];
function gz$gwx50_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_8=true;
var x=['./pages/you/lvpai/webview/webview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/lvpai/webview/webview.wxml'] = [$gwx50_XC_8, './pages/you/lvpai/webview/webview.wxml'];else __wxAppCode__['pages/you/lvpai/webview/webview.wxml'] = $gwx50_XC_8( './pages/you/lvpai/webview/webview.wxml' );
	;__wxRoute = "pages/you/lvpai/webview/webview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/you/lvpai/webview/webview.js";define("pages/you/lvpai/webview/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../cwx/cwx.js");(0,r.CPage)({data:{},onLoad:function(t){var c=Object.keys(t),a="";c.forEach((function(r,c){wx.j("Al6");var i=t[r];if("[object Object]"==Object.prototype.toString.call(i)){var b=e({},i);try{i=JSON.stringify(b)}catch(e){i=t[r]}}a=a+(0===c?"?":"&")+r+"="+i})),r.cwx.sendUbtByPage.ubtDevTrace("lvpai_webview",!0),r.cwx.redirectTo({url:"/pages/ugc/lvpai/webview/webview"+a})}});
},{isPage:true,isComponent:true,currentFile:'pages/you/lvpai/webview/webview.js'});require("pages/you/lvpai/webview/webview.js");$gwx50_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_9 || [];
function gz$gwx50_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_9=true;
var x=['./pages/you/lvpaiHome/lvpaiHome.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/lvpaiHome/lvpaiHome.wxml'] = [$gwx50_XC_9, './pages/you/lvpaiHome/lvpaiHome.wxml'];else __wxAppCode__['pages/you/lvpaiHome/lvpaiHome.wxml'] = $gwx50_XC_9( './pages/you/lvpaiHome/lvpaiHome.wxml' );
	;__wxRoute = "pages/you/lvpaiHome/lvpaiHome";__wxRouteBegin = true;__wxAppCurrentFile__="pages/you/lvpaiHome/lvpaiHome.js";define("pages/you/lvpaiHome/lvpaiHome.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../../cwx/cwx.js");(0,n.CPage)({data:{},onLoad:function(o){n.cwx.sendUbtByPage.ubtDevTrace("lvpai_lvpaihome",!0),n.cwx.switchTab({url:"/pages/lvpai/lvpaiHome/lvpaiHome"})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/you/lvpaiHome/lvpaiHome.js'});require("pages/you/lvpaiHome/lvpaiHome.js");$gwx50_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_10 || [];
function gz$gwx50_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'search-page-view '],[[2,'?:'],[[7],[3,'iphonexFlag']],[1,'iphonex-bottom'],[1,'']]])
Z([3,'search-page-header'])
Z([[9],[[8],'searchInputValue',[[7],[3,'searchInputValue']]],[[8],'searchPlaceHolder',[[7],[3,'searchPlaceHolder']]]])
Z([3,'searchInput'])
Z([[9],[[9],[[8],'searchResultLocationList',[[7],[3,'searchResultLocationList']]],[[8],'searchResultPoiList',[[7],[3,'searchResultPoiList']]]],[[8],'fromHomePage',[[7],[3,'fromHomePage']]]])
Z([3,'searchResult'])
Z([[2,'!'],[[7],[3,'searchIsFree']]])
Z([[8],'searchTabBarList',[[7],[3,'searchTabBarList']]])
Z([3,'searchTab'])
Z([[7],[3,'searchShowBigAlpha']])
Z(z[6])
Z([3,'searchScrollFun'])
Z([a,[3,'pages-view search-page-content '],[[2,'?:'],[[7],[3,'fromHomePage']],[1,'search-page-content-free'],[1,'search-page-content-normal']]])
Z([[7],[3,'toSearchView']])
Z(z[13])
Z([[7],[3,'searchScrollTop']])
Z([[7],[3,'searchScrollAnimation']])
Z([a,[3,'height:'],[[7],[3,'searchScrollHeight']],[3,'rpx']])
Z([[9],[[8],'searchHotCityList',[[7],[3,'searchHotCityList']]],[[8],'toSearchView',[[7],[3,'toSearchView']]]])
Z([3,'searchHotList'])
Z([[9],[[8],'searchAllCityList',[[7],[3,'searchAllCityList']]],[[8],'toSearchView',[[7],[3,'toSearchView']]]])
Z([3,'searchCityList'])
Z([[7],[3,'searchAlphabarShow']])
Z([[9],[[8],'searchAlphabetBarList',[[7],[3,'searchAlphabetBarList']]],[[8],'touchFlag',[[7],[3,'touchFlag']]]])
Z([3,'searchAlphabetBar'])
Z([a,z[17][1],z[17][2],z[17][3]])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_10=true;
var x=['./pages/you/place/searchcity/searchcity.wxml','template/searchTab.wxml','template/searchInput.wxml','template/searchHotList.wxml','template/searchAlphabetBar.wxml','template/searchCityList.wxml','template/searchResult.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_10_1()
var hGH=e_[x[0]].i
_ai(hGH,x[1],e_,x[0],1,1)
_ai(hGH,x[2],e_,x[0],2,2)
_ai(hGH,x[3],e_,x[0],3,2)
_ai(hGH,x[4],e_,x[0],4,2)
_ai(hGH,x[5],e_,x[0],5,2)
_ai(hGH,x[6],e_,x[0],6,2)
var oHH=_n('view')
_rz(z,oHH,'class',0,e,s,gg)
var aLH=_n('view')
_rz(z,aLH,'class',1,e,s,gg)
var eNH=_v()
_(aLH,eNH)
var bOH=_oz(z,3,e,s,gg)
var oPH=_gd(x[0],bOH,e_,d_)
if(oPH){
var xQH=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
eNH.wxXCkey=3
oPH(xQH,xQH,eNH,gg)
gg.f=cur_globalf
}
else _w(bOH,x[0],10,18)
var oRH=_v()
_(aLH,oRH)
var fSH=_oz(z,5,e,s,gg)
var cTH=_gd(x[0],fSH,e_,d_)
if(cTH){
var hUH=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
oRH.wxXCkey=3
cTH(hUH,hUH,oRH,gg)
gg.f=cur_globalf
}
else _w(fSH,x[0],11,18)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,6,e,s,gg)){tMH.wxVkey=1
var oVH=_v()
_(tMH,oVH)
var cWH=_oz(z,8,e,s,gg)
var oXH=_gd(x[0],cWH,e_,d_)
if(oXH){
var lYH=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
oVH.wxXCkey=3
oXH(lYH,lYH,oVH,gg)
gg.f=cur_globalf
}
else _w(cWH,x[0],12,18)
}
tMH.wxXCkey=1
_(oHH,aLH)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,9,e,s,gg)){cIH.wxVkey=1
}
var oJH=_v()
_(oHH,oJH)
if(_oz(z,10,e,s,gg)){oJH.wxVkey=1
var aZH=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',11,'class',1,'data-searchview',2,'scrollIntoView',3,'scrollTop',4,'scrollWithAnimation',5,'style',6],[],e,s,gg)
var t1H=_v()
_(aZH,t1H)
var e2H=_oz(z,19,e,s,gg)
var b3H=_gd(x[0],e2H,e_,d_)
if(b3H){
var o4H=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
t1H.wxXCkey=3
b3H(o4H,o4H,t1H,gg)
gg.f=cur_globalf
}
else _w(e2H,x[0],16,18)
var x5H=_v()
_(aZH,x5H)
var o6H=_oz(z,21,e,s,gg)
var f7H=_gd(x[0],o6H,e_,d_)
if(f7H){
var c8H=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
x5H.wxXCkey=3
f7H(c8H,c8H,x5H,gg)
gg.f=cur_globalf
}
else _w(o6H,x[0],17,18)
_(oJH,aZH)
}
var lKH=_v()
_(oHH,lKH)
if(_oz(z,22,e,s,gg)){lKH.wxVkey=1
var h9H=_v()
_(lKH,h9H)
var o0H=_oz(z,24,e,s,gg)
var cAI=_gd(x[0],o0H,e_,d_)
if(cAI){
var oBI=_1z(z,23,e,s,gg) || {}
var cur_globalf=gg.f
h9H.wxXCkey=3
cAI(oBI,oBI,h9H,gg)
gg.f=cur_globalf
}
else _w(o0H,x[0],19,47)
}
cIH.wxXCkey=1
oJH.wxXCkey=1
lKH.wxXCkey=1
_(r,oHH)
hGH.pop()
hGH.pop()
hGH.pop()
hGH.pop()
hGH.pop()
hGH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4],x[5],x[6]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/place/searchcity/searchcity.wxml'] = [$gwx50_XC_10, './pages/you/place/searchcity/searchcity.wxml'];else __wxAppCode__['pages/you/place/searchcity/searchcity.wxml'] = $gwx50_XC_10( './pages/you/place/searchcity/searchcity.wxml' );
	;__wxRoute = "pages/you/place/searchcity/searchcity";__wxRouteBegin = true;__wxAppCurrentFile__="pages/you/place/searchcity/searchcity.js";define("pages/you/place/searchcity/searchcity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/defineProperty"),e=require("../../../../cwx/cwx.js"),o=require("../service/request"),s=a(require("../../common/common.js"));e.cwx.config.init();var i=[],r=[],c=null;(0,e.CPage)({pageId:"10650055115",checkPerformance:!0,data:{searchPlaceHolder:"热门目的地",iphonexFlag:!1,searchScrollHeight:0,toSearchView:"Hot",searchTabBarList:[],searchCurrentTab:"国内",searchHotCityList:null,searchAllCityList:null,searchInlandHasRender:!1,searchInterHasRender:!1,searchInlandData:{},searchInterData:{},searchHotSpotList:[],searchScrollTop:0,searchAlphabetBarList:[],searchTouchFlag:!1,searchTitleFixed:"热门城市",searchResultLocationList:"",searchResultPoiList:"",searchInputContent:"",searchInputValue:"",searchIsFree:0,searchShowBigAlpha:!1,searchScrollAnimation:!0,searchAlphabarShow:!0,isCrhPage:0,fromHomePage:0,fromCityID:0,topRank:!1,rankingId:"",fromPage:""},onLoad:function(a){parseInt(a.fromTopRank)&&this.setData({topRank:!0}),a.rankingId&&this.setData({rankingId:a.rankingId}),a.fromPage&&this.setData({fromPage:decodeURIComponent(a.fromPage||"")}),a.fromDistrictId&&(this.setData({fromCityID:parseInt(a.fromDistrictId)}),console.log("opt.fromDistrictId")),a.isCrhPage&&this.setData({isCrhPage:1}),a.fromHomePage?(this.pageId="10650009668",this.setData({fromHomePage:1,searchPlaceHolder:"搜索热门出发地"})):(this.pageId="10650009739",this.setData({searchPlaceHolder:"热门目的地"})),e.cwx.setNavigationBarTitle({title:"城市列表"}),this.getIphoneFlag()},onShow:function(){this.toRequestCityData(0),this.data.fromHomePage?(console.log("来自高铁游频道页"),this.setData({searchTabBarList:[]})):this.setData({searchTabBarList:[{tabText:"国内",ac:1},{tabText:"海外",ac:0}]})},onReady:function(){var a=this;e.cwx.getSystemInfo({success:function(t){var e=t.windowHeight;wx.j("wSh"),a.setData({searchScrollHeight:2*e})}})},login:function(){},getIphoneFlag:function(){wx.j("fXj");console.log("logic ---getIphoneFlag---"),console.log("isIphoneX",s.default.isIphoneX()),s.default.isIphoneX()?this.setData({iphonexFlag:!0}):this.setData({iphonexFlag:!1})},toRequestCityData:function(a){wx.j("OGT");var t=this;e.cwx.showLoading({title:"加载中"}),console.log("renderIndex",a);var s={};s=t.data.fromHomePage?{type:"CRH",pageType:"None",bizType:"None",from:"",responseHash:"",businessId:t.data.rankingId}:t.data.topRank?{pageType:"TopRank",bizType:"None",businessId:t.data.rankingId}:{pageType:"None",bizType:"None",from:"",responseHash:"",businessId:t.data.rankingId},a?t.data.searchInterHasRender?(console.log("已经加载过国外城市数据"),t.setData({searchHotCityList:t.data.searchInterData.hotCities,searchAllCityList:t.data.searchInterData.cityMainList,searchAlphabetBarList:t.data.searchInterData.alphaList},(function(){wx.j("Tjt"),t.setData({toSearchView:"Hot",searchTitleFixed:"热门城市",searchScrollTop:0},(function(){wx.j("2Os"),e.cwx.hideLoading(),t.searchScrollEleTop()}))}))):(console.log("第一次加载国外城市数据"),(0,o.getInterCityList)(s,(function(a){wx.j("N8t"),console.log("getInterCityList",a);var o=t.toHandleAlphaList(a);a.data.alphaList=o,t.setData({searchHotCityList:a.data.hotCities,searchAllCityList:a.data.cityMainList,searchAlphabetBarList:a.data.alphaList,searchInterData:a.data,searchInterHasRender:!0},(function(){wx.j("xhA"),t.setData({toSearchView:"Hot",searchTitleFixed:"热门城市",searchScrollTop:0},(function(){wx.j("0NQ"),e.cwx.hideLoading(),t.searchScrollEleTop()}))}))}))):t.data.searchInlandHasRender?(console.log("已经加载过国内城市数据"),t.setData({searchHotCityList:t.data.searchInlandData.hotCities,searchAllCityList:t.data.searchInlandData.cityMainList,searchAlphabetBarList:t.data.searchInlandData.alphaList},(function(){wx.j("d6w"),t.setData({toSearchView:"Hot",searchTitleFixed:"热门城市",searchScrollTop:0},(function(){wx.j("yn7"),e.cwx.hideLoading(),t.searchScrollEleTop()}))}))):(console.log("第一次加载国内城市数据"),(0,o.getInLandCityList)(s,(function(a){wx.j("FGE"),console.log("getInLandCityList",a);var o=t.toHandleAlphaList(a);a.data.alphaList=o,t.setData({searchHotCityList:a.data.hotCities,searchAllCityList:a.data.cityMainList,searchAlphabetBarList:a.data.alphaList,searchInlandData:a.data,searchInlandHasRender:!0},(function(){wx.j("2t7"),t.setData({toSearchView:"Hot",searchTitleFixed:"热门城市",searchScrollTop:0},(function(){wx.j("EyO"),e.cwx.hideLoading(),t.searchScrollEleTop()}))}))})))},toHandleAlphaList:function(a){wx.j("K93");console.log("logic --- toHandleAlphaList ---",a);var t=a.data.cityMainList,e=[],o={alpha:"Hot"};return e.push(o),t&&(t||[]).forEach((function(a){wx.j("cZv");var t={alpha:a.categoryName};e.push(t)})),console.log("getAlphabetList",e),e},searchTabBarClick:function(a){wx.j("3O5");var e=a.currentTarget.dataset.index,o=this.data.searchTabBarList.length,s=this.data.searchCurrentTab,i=a.currentTarget.dataset.tab;if(console.log({index:e,tabLen:o,searchTab:s,clickTab:i}),s===i)console.log("点击的是同一个page");else{console.log("点击的是不同page"),this.searchScrollFlag=!1,console.log("searchScrollTop",this.data.searchScrollTop);for(var r=0;r<o;r++)if(r===e){var c="searchTabBarList["+e+"].ac";this.setData(t({},c,1))}else{var n="searchTabBarList["+r+"].ac";this.setData(t({},n,0))}this.toRequestCityData(e),this.setData({searchCurrentTab:i}),console.log("点击的tab是",this.data.searchCurrentTab),console.log(this.data.toSearchView)}},searchInputClick:function(a){wx.j("kC4");var t=this,e=a.detail.value;e?(console.log("输入框不为空"),t.setData({searchInputContent:a.detail.value,searchAlphabarShow:!1}),c&&(clearTimeout(c),c=null),c=setTimeout((function(){wx.j("4gx"),t.toRequestSearchResult(e)}),400)):(console.log("输入框为空"),c&&(clearTimeout(c),c=null),t.setData({searchResultLocationList:"",searchInputValue:"",searchAlphabarShow:!0}))},searchInputTrace:function(){wx.j("02S");this.ubtTrace("",{pageId:this.pageId,actioncode:"c_search"})},openOrClosed:function(a){wx.j("sOa");var t=a.currentTarget.dataset.index,e=this.data.searchResultLocationList,o=e[t].showRows;e[t].showRows=!o,this.setData({searchResultLocationList:e})},toRequestSearchResult:function(a){wx.j("dpX");var t,o=this;t=o.data.fromHomePage?{keyword:a,type:"CRH"}:{keyword:a};var s={data:JSON.stringify({keyword:a}),serviceName:"DestinationCoreService.suggestDistrict"};e.cwx.request({url:"/restapi/soa2/17916/json/invokeOnDemand",data:s,success:function(e){var s;if((wx.j("Izl"),200===e.statusCode&&e.data)&&(e.data.responseStatus?s=e.data.responseStatus.ack:e.data.ResponseStatus&&(s=e.data.ResponseStatus.Ack),"Success"===s)){var i=JSON.parse(e.data&&e.data.data||{});console.log("logic ---getDistrictPageGetData---",i);var r=[];(i&&i.searchGroupList||[]).forEach((function(a){wx.j("KR5");var e={cityId:a.parentLocation.districtId,cityName:a.parentLocation.unionName,districtId:a.parentLocation.districtId,districtName:a.parentLocation.unionName,eCityName:a.parentLocation.eunionName,parentName:"",type:a.parentLocation.geocategoryId,typeName:a.parentLocation.geocategoryName,h5url:a.parentLocation.h5Url,url:a.parentLocation.url,showRows:!1,subLocations:a.subLocations};if(t.keyword){var o=a.parentLocation.unionName||"",s=t.keyword,i=new RegExp("^".concat(s,"|").concat(s,"$"),"g"),c=o.split(s),n=[];i.test(o)?(o===s&&c.pop(),c&&(c||[]).forEach((function(a,t){wx.j("YCK"),0===a.length&&c.splice(t,1,s)})),n=c):(c&&(c||[]).forEach((function(a){wx.j("llB"),n.push(a),n.push(s)})),n.pop()),e.highlight=n}if(t.keyword){var h=a.parentLocation.eunionName||"",l=t.keyword,d=new RegExp("^".concat(l,"|").concat(l,"$"),"g"),u=h.split(l),g=[];d.test(h)?(h===l&&u.pop(),u&&(u||[]).forEach((function(a,t){wx.j("c0B"),0===a.length&&u.splice(t,1,l)})),g=u):(u&&(u||[]).forEach((function(a){wx.j("JNR"),g.push(a),g.push(l)})),g.pop()),e.ehighlight=g}r.push(e)})),console.log("tmp_locations",r),r&&(r||[]).forEach((function(t){wx.j("imZ"),t.keyword=a})),o.setData({searchResultLocationList:r})}},fail:function(a){wx.j("IAN"),console.log(a)}})},searchConfirm:function(){wx.j("tTL"),console.log("searchConfirmBtn")},searchCancel:function(){wx.j("PZc");console.log("clickcancelgetinputvalue",this.data.searchInputContent),this.data.searchInputContent?(this.setData({searchResultLocationList:"",searchInputValue:"",searchInputContent:"",searchAlphabarShow:!0}),e.cwx.setNavigationBarTitle({title:"城市列表"}),console.log("getinputvalue",this.data.searchInputContent)):(e.cwx.navigateBack(),console.log("点击取消返回上一页"))},searchAlphabetClick:function(a){wx.j("cKU");var t=this,e=(t.data.searchAlphabetBarList.length,a.currentTarget.dataset.alpha.alpha);t.setData({toSearchView:e}),console.log("AlphabetTouch",a);for(var o=i,s=0;s<o.length;s++)e===o[s].cityID&&("Hot"===e?t.setData({searchTitleFixed:"热门城市"}):t.setData({searchTitleFixed:e}),t.setData({searchShowBigAlpha:!0}),setTimeout((function(){wx.j("plu"),t.setData({searchShowBigAlpha:!1})}),1e3))},searchScrollFun:function(a){wx.j("P6Y")},searchScrollEleTop:function(){wx.j("EOU");this.data.searchAlphabetBarList;i=[],r=[],e.cwx.createSelectorQuery().selectAll(".searchcity-item").boundingClientRect((function(a){wx.j("fhv"),a&&(a||[]).forEach((function(a){wx.j("nXv");var t={cityID:a.id,cityTop:a.top};i.push(t)}))})).exec(),e.cwx.createSelectorQuery().selectAll(".searchalphabetbar-item").boundingClientRect((function(a){wx.j("Tp8"),a&&(a||[]).forEach((function(a){wx.j("6II");var t={alphaID:a.id,alphaTop:a.top};r.push(t)}))})).exec()},searchCityJump:function(a){wx.j("l7q");var t=a.currentTarget.dataset.citydata.cityID,o=a.currentTarget.dataset.citydata.cityName;if(console.log("cityItemInfo",a.currentTarget.dataset.citydata),this.ubtTrace("",{pageId:this.pageId,actioncode:"c_click_destination"}),this.data.fromPage)return e.cwx.setStorageSync("SEARCHCITYCITYID_DESTINATIONPAGE",t),void e.cwx.navigateBack();var s,i=getCurrentPages(),r=i[i.length-2];this.data.isCrhPage?(s={isCrhPage:1,viewDistrictId:t,fromDistrictId:this.data.fromCityID,fromSearch:!0},console.log("changeData",s)):s=this.data.fromHomePage?{fromCityId:t,fromSearch:!0,fromCity:o}:this.data.topRank?{districtId:t}:{viewDistrictId:t,fromSearch:!0},i.length>1&&(this.data.fromHomePage||r.toTraceSelectCity&&r.toTraceSelectCity(t),r.setData&&r.setData(s),e.cwx.navigateBack({delta:1}))},searchResultJump:function(a){wx.j("j7O");var t=a.currentTarget.dataset.districtid,o=a.currentTarget.dataset.cityname;if(console.log("cityItemInfo",o,t),this.ubtTrace("",{pageId:this.pageId,actioncode:"c_click_destination"}),this.data.fromPage)return e.cwx.setStorageSync("SEARCHCITYCITYID_DESTINATIONPAGE",t),void e.cwx.navigateBack();var s,i=getCurrentPages(),r=i[i.length-2];s=this.data.isCrhPage?{isCrhPage:1,viewDistrictId:t,fromDistrictId:this.data.fromCityID,fromSearch:!0}:this.data.fromHomePage?{fromCityId:t,fromSearch:!0,fromCity:o}:this.data.topRank?{districtId:t}:{viewDistrictId:t,fromSearch:!0},i.length>1&&(this.data.fromHomePage||r.toTraceSelectCity&&r.toTraceSelectCity(t),r.setData&&r.setData(s),e.cwx.navigateBack({delta:1}))}});
},{isPage:true,isComponent:true,currentFile:'pages/you/place/searchcity/searchcity.js'});require("pages/you/place/searchcity/searchcity.js");$gwx50_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_11 || [];
function gz$gwx50_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_11=true;
var x=['./pages/you/place/upload/upload.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/you/place/upload/upload.wxml'] = [$gwx50_XC_11, './pages/you/place/upload/upload.wxml'];else __wxAppCode__['pages/you/place/upload/upload.wxml'] = $gwx50_XC_11( './pages/you/place/upload/upload.wxml' );
	;__wxRoute = "pages/you/place/upload/upload";__wxRouteBegin = true;__wxAppCurrentFile__="pages/you/place/upload/upload.js";define("pages/you/place/upload/upload.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),c=require("../../../../cwx/cwx.js");(0,c.CPage)({onLoad:function(r){console.log("options",r);var t=Object.keys(r),a="";t.forEach((function(c,t){wx.j("7YQ");var o=r[c];if("[object Object]"==Object.prototype.toString.call(o)){var i=e({},o);try{o=JSON.stringify(i)}catch(e){o=r[c]}}a=a+(0===t?"?":"&")+c+"="+o})),c.cwx.sendUbtByPage.ubtDevTrace("lvpai_upload",!0),c.cwx.redirectTo({url:"/pages/ugc/place/upload/upload"+a})}});
},{isPage:true,isComponent:true,currentFile:'pages/you/place/upload/upload.js'});require("pages/you/place/upload/upload.js");