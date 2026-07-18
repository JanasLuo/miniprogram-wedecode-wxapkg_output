var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/playyard/activity-rules/index.json'] = {"navigationBarTitleText":"活动规则","usingComponents":{"exception":"../../../components/exception/index"}};
		__wxAppCode__['pages/playyard/component/coupon-item/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/playyard/component/share/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/playyard/component/toast/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/playyard/coupon/group.json'] = {"navigationStyle":"custom","enablePullDownRefresh":false,"usingComponents":{"exception":"../../../components/exception/index","custom-navigation":"../../../components/navigation/index","loading":"../../../components/loading/index","toast":"../component/toast/_index","bottomModal":"../../../components/bottomModal/index","dialog":"../../../components/dialog/_index"}};
		__wxAppCode__['pages/playyard/my-activity/index.json'] = {"navigationBarTitleText":"我的活动","usingComponents":{"coupon-item":"../component/coupon-item/_index","exception":"../../../components/exception/index","bottomModal":"../../../components/bottomModal/index"}};
		__wxAppCode__['pages/playyard/my-activity/share.json'] = {"navigationBarTitleText":"分享活动","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","usingComponents":{"dialog":"../../../components/dialog/_index"}};
		__wxAppCode__['pages/playyard/pay/wxpay.json'] = {"navigationBarTitleText":"支付订单","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/playyard/share/index.json'] = {"navigationBarTitleText":"","navigationStyle":"custom","usingComponents":{"exception":"../../../components/exception/index","dialog":"../../../components/dialog/_index","custom-navigation":"../../../components/navigation/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/playyard/activity-rules/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/playyard/coupon/group.wxml"]=["./footer.wxml","./pages/playyard/component/project-select/_index.wxml",];__WXML_DEP__["./pages/playyard/my-activity/index.wxml"]=["./footer.wxml","./pages/playyard/component/project-select/_index.wxml",];__WXML_DEP__["./pages/playyard/my-activity/share.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/playyard/pay/wxpay.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/playyard/share/index.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51 || [];
function gz$gwx51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_1)return __WXML_GLOBAL__.ops_cached.$gwx51_1
__WXML_GLOBAL__.ops_cached.$gwx51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'project-select'])
Z([3,'project-select-modal'])
Z([3,'body'])
Z([3,'hideProjectModal'])
Z([3,'doNothing'])
Z([3,'scroll-view-stats'])
Z(z[4])
Z([3,'project-content'])
Z([[7],[3,'projectList']])
Z([3,'index'])
Z([3,'clickListBuyTicket'])
Z([3,'project-item'])
Z([[6],[[7],[3,'item']],[3,'projectId']])
Z([[6],[[7],[3,'item']],[3,'redirectUrl']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'startTime']],[[6],[[7],[3,'item']],[3,'endTime']]])
})(__WXML_GLOBAL__.ops_cached.$gwx51_1);return __WXML_GLOBAL__.ops_cached.$gwx51_1
}
function gz$gwx51_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_2)return __WXML_GLOBAL__.ops_cached.$gwx51_2
__WXML_GLOBAL__.ops_cached.$gwx51_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'team-item'])
Z([3,'goToChatRoom'])
Z([3,'team-item scroll-view-stats'])
Z([[6],[[7],[3,'teamDetail']],[3,'groupChatId']])
Z([[6],[[7],[3,'teamDetail']],[3,'ipId']])
Z([[6],[[7],[3,'teamDetail']],[3,'groupChatStatus']])
Z([[6],[[7],[3,'teamDetail']],[3,'teamId']])
Z([3,'b_movie_d8t50530_mc'])
Z([[8],'custom',[[8],'yb_activity_id',[[6],[[7],[3,'teamDetail']],[3,'teamId']]]])
Z([3,'b_movie_ehk3qffm_mv'])
Z(z[8])
Z([3,'ip'])
Z([[2,'==='],[[6],[[7],[3,'teamDetail']],[3,'groupChatStatus']],[1,0]])
Z(z[12])
Z([[2,'=='],[[6],[[7],[3,'teamDetail']],[3,'status']],[1,0]])
Z(z[12])
Z([3,'team-item-footer'])
Z([3,'member'])
Z([[6],[[7],[3,'teamDetail']],[3,'memberList']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z(z[1])
Z([3,'team-item-btn chat scroll-view-stats'])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z([3,'b_movie_d8t50530_mv'])
Z([[2,'+'],[[2,'+'],[1,'mine-item-chat-'],[[6],[[7],[3,'teamDetail']],[3,'teamId']]],[[7],[3,'index']]])
Z([[2,'&&'],[[6],[[7],[3,'teamDetail']],[3,'unRead']],[[2,'=='],[[6],[[7],[3,'teamDetail']],[3,'groupChatStatus']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx51_2);return __WXML_GLOBAL__.ops_cached.$gwx51_2
}
__WXML_GLOBAL__.ops_set.$gwx51=z;
__WXML_GLOBAL__.ops_init.$gwx51=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/playyard/component/project-select/_index.wxml','./pages/playyard/component/team-item/_index.wxml'];d_[x[0]]={}
d_[x[0]]["project-select"]=function(e,s,r,gg){
var z=gz$gwx51_1()
var b=x[0]+':project-select'
r.wxVkey=b
gg.f=$gdc(f_["./pages/playyard/component/project-select/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('bottomModal')
_rz(z,oB,'id',1,e,s,gg)
var xC=_n('view')
_rz(z,xC,'slot',2,e,s,gg)
var oD=_mz(z,'view',['catchtap',3,'catchtouchmove',1,'class',2],[],e,s,gg)
var fE=_mz(z,'view',['catchtap',6,'class',1],[],e,s,gg)
var cF=_v()
_(fE,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_mz(z,'view',['catchtap',10,'class',1,'data-projectId',2,'data-redirectUrl',3],[],cI,oH,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,14,cI,oH,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
_(oJ,aL)
return oJ
}
cF.wxXCkey=2
_2z(z,8,hG,e,s,gg,cF,'item','index','index')
_(oD,fE)
_(xC,oD)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx51_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["team-item"]=function(e,s,r,gg){
var z=gz$gwx51_2()
var b=x[1]+':team-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/playyard/component/team-item/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',1,'class',1,'data-groupchatid',2,'data-ipid',3,'data-status',4,'data-teamid',5,'data-val_bid',6,'data-val_lab',7,'data-view_bid',8,'data-view_lab',9],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',11,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,12,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
var hG=_v()
_(cF,hG)
if(_oz(z,14,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,15,e,s,gg)){xC.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',16,e,s,gg)
var cI=_v()
_(oH,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_v()
_(tM,bO)
if(_oz(z,20,aL,lK,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
return tM
}
cI.wxXCkey=2
_2z(z,18,oJ,e,s,gg,cI,'member','index','index')
var oP=_mz(z,'view',['data-no_repeat_view',-1,'catchtap',21,'class',1,'data-groupchatid',2,'data-ipid',3,'data-status',4,'data-teamid',5,'data-val_bid',6,'data-val_lab',7,'data-view_bid',8,'data-view_key',9],[],e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,31,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
_(oH,oP)
_(xC,oH)
}
else{xC.wxVkey=2
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx51_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/component/project-select/_index.wxml'] = [$gwx51, './pages/playyard/component/project-select/_index.wxml'];else __wxAppCode__['pages/playyard/component/project-select/_index.wxml'] = $gwx51( './pages/playyard/component/project-select/_index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/component/team-item/_index.wxml'] = [$gwx51, './pages/playyard/component/team-item/_index.wxml'];else __wxAppCode__['pages/playyard/component/team-item/_index.wxml'] = $gwx51( './pages/playyard/component/team-item/_index.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/playyard/component/toast/_toast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();module.exports={showToast:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";t.emit("SHOW_TOAST",o,e)},hideToast:function(){t.emit("HIDE_TOAST")}}}();
},{isPage:false,isComponent:false,currentFile:'pages/playyard/component/toast/_toast.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/playyard/constant/_images.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={shareBlackIcon:"//obj.pipi.cn/festatic/common/media/1661168409335-shareBlackIcon.png",shareWhiteIcon:"//p1.meituan.net/scarlett/e8c6322ce39ca17bead69e41858728fe943.png",moreKolIcon:"//obj.pipi.cn/festatic/common/media/1660111956937-morekol.png",hotIcon:"//obj.pipi.cn/festatic/common/media/1660208028767-hotIcon.png",newIcon:"//obj.pipi.cn/festatic/common/media/1660114745304-newIcon.png",rightArrowWhite:"//obj.pipi.cn/festatic/common/media/1660038610352-rightArrowWhite.png",rightArrowBlack:"//obj.pipi.cn/festatic/common/media/1660118995440-arrowRightBlack.png",reasonIcon:"//obj.pipi.cn/festatic/common/media/1660103227885-reasonIcon.png",closeModalIcon:"//obj.pipi.cn/festatic/common/media/1660208032025-close-modal.png",hasCouponIcon:"//obj.pipi.cn/festatic/common/media/1660221701286-couponIcon.png",homeNavBg:"//obj.pipi.cn/festatic/common/media/1660222314315-bg-head-1.png",locationIcon:"//obj.pipi.cn/festatic/common/media/1660226477794-location.png",timeIcon:"//obj.pipi.cn/festatic/common/media/1660226480914-time.png",inviteCouponIcon:"//obj.pipi.cn/festatic/common/media/1660226484390-invite-coupon.png",noticeIcon:"//obj.pipi.cn/festatic/common/media/1660295366354-notice.png",shareImg:"//obj.pipi.cn/festatic/common/media/1660532009138-shareImg.png",playIcon:"//obj.pipi.cn/festatic/common/image/0d6997c9a3f6b5a82ab515ec6388da03.png",emptyIcon:"//obj.pipi.cn/festatic/common/image/7780e15776eae40c9d15605d3ebe0a0b.png",defaultAvatar:"//p1.meituan.net/scarlett/aa7c13375f8ca07c8efb45e25321008f8306.png",mineIcon:"//obj.pipi.cn/festatic/common/media/1660879243852-mine-icon.png",guideIcon:"//obj.pipi.cn/festatic/common/media/1660879248017-guide.png"}}();
},{isPage:false,isComponent:false,currentFile:'pages/playyard/constant/_images.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/playyard/constant/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var a={PAY_ONCE:{value:1,name:"立即支付"},INVITE_FRIENDS:{value:2,name:"邀请好友"},ONLINE_SEAT:{value:7,name:"在线选座"},ONLINE_SEAT_FAIL:{value:18,name:"在线选座"},PICK_TICKET:{value:10,name:"去取票"},WRITE_REVIEW:{value:14,name:"写评价"},EDIT_REVIEW:{value:15,name:"编辑评价"},JOIN_NOW:{value:3,name:"立即加入"},GROUP_SUCCESS:{value:5,name:"组团成功"},GROUP_FAIL:{value:6,name:"组团失败"},OFFLINE_ACTIVITY:{value:12,name:"活动已下线"}};module.exports={RECOMMEND_LIMIT:12,INTRODUCTION:[{title:"城市玩家",contentArray:["是猫眼演出为有趣会玩爱分享的你打造的专属榜单。在这里，你可以找到志趣相投的新伙伴！榜单根据猫眼观演团成员在全网发布内容的影响力及热度，每月精选出优质创作者进行展示。赶快分享你的演出玩乐体验，奇遇和你一样有趣的人！"]},{title:"如何参与",contentArray:["用户加入「猫眼观演团」并向官方提交优质作品，就有机会进入玩家榜梯队，获得更多扶持及观演机会。越多创作优质内容，越容易进入榜单前列哦~"]}],BUSINESS_TYPES:{MOVIE:1,SHOW:2},COUPON_STATUS:{TOTAL:0,SUCCESS:1,ONGOING:2,FAILED:3},ACTIVITY_STATUS:{TOTAL:0,SUCCESS:1,ONGOING:2,FAILED:3},ACTIVITY_STATUS_DESC:{1:{icon:"//obj.pipi.cn/festatic/common/image/a2e6c25b0c89ac944791a37b83c2cd9a.png",content:"已成功"},2:{icon:"//obj.pipi.cn/festatic/common/image/37598331715e57388800995bbaf7bc2b.png",content:"进行中"},3:{icon:"//obj.pipi.cn/festatic/common/image/54ee07e2ae5c1e3a78005fdd4667b7ff.png",content:"已失败"}},IP_TYPE:{MOVIE:1,SHOW:2,CLOSE_HOUSE:3},I_LINK:{test:"i.test.maoyan.com",staging:"i.st.maoyan.com",prod:"i.maoyan.com"},CANARY_LINK:{test:"canary.movie.test.maoyan.com",staging:"canary.movie.st.maoyan.com",prod:"m.maoyan.com"},ACTIVITY_BTN:a,BTN_WHITE:[a.INVITE_FRIENDS.value,a.WRITE_REVIEW.value,a.EDIT_REVIEW.value]}}();
},{isPage:false,isComponent:false,currentFile:'pages/playyard/constant/_index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/playyard/coupon/_constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function E(E,T,I){return T in E?Object.defineProperty(E,T,{value:I,enumerable:!0,configurable:!0,writable:!0}):E[T]=I,E}Object.defineProperty(exports,"__esModule",{value:!0});exports.BUSINESS_TYPE_MAP={MOVIE:1,SHOW:2},exports.BUSINESS_TYPE_TIP={1:"观影",2:"观演"};var T,I,_,O=exports.ACTIVITY_STATUS={NOT_CREATE:0,SPELLING:1,SUCCESS:2,TIME_OUT_FAIL:3,COUPON_EMPTY_FAIL:4,GROUP_TIMEOUT_FAIL:5},S=(exports.COUPONS_STATUS={NOT_ACCOUNT:1,USED:2,RECEIVED:3,EXPIRED:4},exports.COUPONS_STOCK_STATUS={NORMAL:1,EMPTY:2},exports.SUMMARY_STATUS={MASTER_COUPON_UNUSED:1,COUPON_EMPTY:2,MASTER_JOINED:3,MASTER_NOT_CREATE:4,PARTNER_JOINED:5,SUCCESS_LIMIT:6,GROUP_EXPIRED:7,ACTIVITY_EXPIRED:8,FULL:9,HELP_LIMIT:10,JOIN:11,AC_FAIL:12});exports.BTN_STATUS={INVITE:0,VIEW_OTHER:1,INIT_MINE:2,RE_INIT_MINE:3,USE_COUPON:4,VIEW_COUPON_LIST:5,COUPON_USED:6},exports.BTN_TEXT={0:"邀好友领券",1:"看看其他活动",2:"发起我的分享",3:"重新发起",4:"去使用",5:"查看领券进度",6:"已使用"},exports.SPELL_INCENTIVE=(E(T={},O.NOT_CREATE,'邀满<div class="incentive-group-num">lackGroupNum</div>位好友 即可获优惠券'),E(T,O.SUCCESS,"恭喜获得优惠券"),E(T,O.SPELLING,'差<div class="incentive-group-num">lackGroupNum</div>人即可获优惠券'),E(T,O.TIME_OUT_FAIL,"超时未完成，领券失败"),E(T,O.GROUP_TIMEOUT_FAIL,"该分享领券活动已结束"),E(T,O.COUPON_EMPTY_FAIL,"好可惜，优惠券被抢光了"),T),exports.JOIN_ERROR_INCENTIVE=(E(I={},S.COUPON_EMPTY,"好可惜，优惠券被抢光了"),E(I,S.SUCCESS_LIMIT,"你已参加过该活动，无法重复加入"),E(I,S.GROUP_EXPIRED,"该分享领券活动已结束"),E(I,S.ACTIVITY_EXPIRED,"超时未完成，领券失败"),E(I,S.FULL,"TA人缘太好，已集齐人"),E(I,S.HELP_LIMIT,"你今天的助力次数已用光"),I),exports.JOIN_ERROR_TIP=(E(_={},S.SUCCESS_LIMIT,"<div>你已参加过该活动，</div>无法重复加入"),E(_,S.GROUP_EXPIRED,"你来晚啦，看看别的吧"),E(_,S.ACTIVITY_EXPIRED,"你来晚啦，看看别的吧"),E(_,S.FULL,"你来晚啦，看看别的吧"),E(_,S.HELP_LIMIT,"<div>您今日的助力次数已达上线，</div>助力失败"),E(_,S.COUPON_EMPTY,"你来晚啦，看看别的吧"),E(_,S.AC_FAIL,"你来晚啦，看看别的吧"),_),exports.JOIN_ERROR_CODE=[S.SUCCESS_LIMIT,S.GROUP_EXPIRED,S.ACTIVITY_EXPIRED,S.FULL,S.HELP_LIMIT,S.COUPON_EMPTY,S.AC_FAIL],exports.GROUP_STATUS={notOnline:0,online:1,offline:2},exports.GOOD_STATUS={notOnline:0,online:1,offline:2},exports.CREATE_ERROR_CODE={HELP_LIMIT:[13000302,13000303]},exports.COUPON_STOCK_STATUS={sufficient:1,empty:2}}();
},{isPage:false,isComponent:false,currentFile:'pages/playyard/coupon/_constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/playyard/coupon/_images.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function c(c,i,e){return i in c?Object.defineProperty(c,i,{value:e,enumerable:!0,configurable:!0,writable:!0}):c[i]=e,c}var i,e=require("./_constant");module.exports={successIcon:"//obj.pipi.cn/festatic/common/media/1667465254175-success-icon.png",lightning:"//obj.pipi.cn/festatic/common/media/1667476740797-lightning.png",inviteText:"//obj.pipi.cn/festatic/common/media/1668496522170-header.png",inviteBtns:(i={},c(i,e.BTN_STATUS.INVITE,"https://obj.pipi.cn/festatic/common/image/4a2aca2804dbc4bde6f1dc80037ab7eb.png"),c(i,e.BTN_STATUS.INIT_MINE,"https://obj.pipi.cn/festatic/common/image/320316a5697af4ae921aa267ff7e01d2.png"),c(i,e.BTN_STATUS.RE_INIT_MINE,"https://obj.pipi.cn/festatic/common/image/1376425209ff9c011504586dce37a46c.png"),c(i,e.BTN_STATUS.VIEW_OTHER,"https://obj.pipi.cn/festatic/common/image/a28a6a50f79f3100bd00dacc9961d571.png"),c(i,e.BTN_STATUS.USE_COUPON,"https://obj.pipi.cn/festatic/common/image/105407466a5e100623d78e333fd493f3.png"),c(i,e.BTN_STATUS.VIEW_COUPON_LIST,"https://obj.pipi.cn/festatic/common/image/e64e73f8f2b18d1c4118bba8753a345f.png"),c(i,e.BTN_STATUS.COUPON_USED,"https://obj.pipi.cn/festatic/common/image/8ef4b9d8f17f74133e5f0c82b0d6c44f.png"),i),successModalImgs:{closeModalIcon:"//obj.pipi.cn/festatic/common/media/1667812559650-modal_close.png",modalBackBg:"//obj.pipi.cn/festatic/common/image/cf1658c04f566dd75bc401e4e6056828.png",modalUpBg:"//obj.pipi.cn/festatic/common/image/9e88498b14566588b923a0b69ff15d16.png"},loadingIcon:"//obj.pipi.cn/festatic/common/media/1667875787058-loading.png",shareImgs:{movieShareBg:"https://obj.pipi.cn/festatic/common/media/1667964242944-movie_bg.png",showShareBg:"https://obj.pipi.cn/festatic/common/media/1667964245491-show_bg.png",showShareDefault:"https://obj.pipi.cn/festatic/common/image/c6e356c022aa6edc24ef567a5c7cf165.png",movieShareDefault:"https://obj.pipi.cn/festatic/common/image/47dd153d4c24653d198f67a5ebe609a0.png"},closeModalIcon:"//obj.pipi.cn/festatic/common/media/1660208032025-close-modal.png",defaultPoster:"https://obj.pipi.cn/festatic/common/media/1668134438439-posterDefault.png"}}();
},{isPage:false,isComponent:false,currentFile:'pages/playyard/coupon/_images.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/playyard/my-activity/scripts/_common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function r(r){if(Array.isArray(r)){for(var t=0,e=Array(r.length);t<r.length;t++)e[t]=r[t];return e}return Array.from(r)}var t=function(r,t){if(Array.isArray(r))return r;if(Symbol.iterator in Object(r))return function(r,t){var e=[],n=!0,i=!1,a=void 0;try{for(var o,u=r[Symbol.iterator]();!(n=(o=u.next()).done)&&(e.push(o.value),!t||e.length!==t);n=!0);}catch(r){i=!0,a=r}finally{try{!n&&u.return&&u.return()}finally{if(i)throw a}}return e}(r,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},e={0:14.399993896484375,1:9.623992919921875,2:14.399993896484375,3:14.399993896484375,4:14.399993896484375,5:14.399993896484375,6:14.399993896484375,7:13.12799072265625,8:14.399993896484375,9:14.399993896484375," ":7.9919891357421875,"!":7.9919891357421875,'"':10.24798583984375,"#":14.399993896484375,$:14.399993896484375,"%":23.279998779296875,"&":17.423995971679688,"'":5.855987548828125,"(":7.9919891357421875,")":7.9919891357421875,"*":12.143997192382812,"+":14.519989013671875,",":6.33599853515625,"-":14.519989013671875,".":6.33599853515625,"/":12,":":6.33599853515625,";":6.33599853515625,"<":14.519989013671875,"=":14.519989013671875,">":14.519989013671875,"?":12.887985229492188,"@":20.591995239257812,A:15.767990112304688,B:16.24798583984375,C:17.47198486328125,D:16.943984985351562,E:15.287994384765625,F:13.847991943359375,G:17.951995849609375,H:17.279998779296875,I:5.68798828125,J:12.407989501953125,K:16.55999755859375,L:14.11199951171875,M:21.167999267578125,N:17.255996704101562,O:18.407989501953125,P:15.407989501953125,Q:18.407989501953125,R:16.2239990234375,S:15.167999267578125,T:14.855987548828125,U:17.135986328125,V:15.33599853515625,W:22.319992065429688,X:15.287994384765625,Y:15.887985229492188,Z:14.975997924804688,"[":7.9919891357421875,"]":7.9919891357421875,"^":12.431991577148438,_:12,"`":7.9919891357421875,a:13.415985107421875,b:14.063995361328125,c:13.12799072265625,d:14.063995361328125,e:13.319992065429688,f:8.951995849609375,g:14.183990478515625,h:13.343994140625,i:6.1439971923828125,j:6.407989501953125,k:12.695999145507812,l:5.6399993896484375,m:20.519989013671875,n:13.415985107421875,o:14.063995361328125,p:14.063995361328125,q:14.063995361328125,r:8.759994506835938,s:12.1199951171875,t:8.519989013671875,u:13.439987182617188,v:11.5679931640625,w:18.1199951171875,x:12.215988159179688,y:11.90399169921875,z:11.68798828125,"{":7.9919891357421875,"|":4.67999267578125,"}":7.9919891357421875,"~":12,"":0},n=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null,i=wx.createCanvasContext("shareCanvas");n&&(i.font=n);var a=i.measureText(r.toString()).width;if(void 0===a&&(a=0,n)){var o=n.split(" "),u=t(o,2),f=u[0],l=(u[1],parseInt(f));if(l)for(var g=l/24,h=0;h<r.length;h++)a+=e[r[h]]?e[r[h]]/2*g:24*g}return a},i=function(r){for(var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:299,e=arguments.length>2&&void 0!==arguments[2]?arguments[2]:10,i=r.match(/[a-z]+[\-\']?[a-z]*/gi),a=r.split("\n"),o="",u=0,f=0,l=0,g=[],h=t+1,s=new RegExp("^[ ]+$"),c=function(r){s.test(r)&&l++,n(o+r,e+"px PingFangSC-Regular")+l<=h?o+=r:(l=0,g.push(o),o=r)},v=0;v<a.length;v++)for(u=0,a[v].length||g.push("");u<a[v].length;){var p=a[v][u],A=/[a-zA-Z]/.test(p);if(A)a[v].substring(u,u+i[f].length)==i[f]&&(c(i[f]),u+=i[f].length,f++);else if(p.charCodeAt(0)>=55296&&p.charCodeAt(0)<=56319){var x=a[v].substring(u,u+2);c(x),u+=2}else c(a[v][u]),u++;u==a[v].length&&(g.push(o),o="")}return g},a=function(r){return function(r){return[0,1,2,3,4][Math.ceil(r.length/8)]}(parseInt(r,16).toString(2))};module.exports={getTextWidth:n,getContentTextList:i,get2RowsList:function(r){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2,e=arguments.length>2&&void 0!==arguments[2]?arguments[2]:299;if(r){var n=[],a=i(r,e);return a.map((function(r,e){var i=a.length,o=r.length,u=r;1===e&&i>t&&(o>15?u=u.substring(0,o-3)+"...":u+="..."),e<t&&n.push(u)})),n}},toRpx:function(r){return 2*r},cutstr:function(r,t){for(var e="",n=!1,i=0,o=0,u=0,f=0;f<r.length;f++){var l=r.codePointAt(f).toString(16);if(l.length>4&&1+ ++f<r.length&&(n="200d"==r.codePointAt(f+1).toString(16)),n){if(i+=a(l),f==r.length-1){if(!((o+=i)<=t))break;e+=r.substr(u,f-u+1)}}else{if(0!=i){if(o+=i,!((o+=a(l))<=t))break;e+=r.substr(u,f-u+1),u=f+1,i=0;continue}if(!((o+=a(l))<=t))break;e+=l.length<=4?r[f]:r[f-1]+r[f],u=f+1}}return e.length<r.length&&(e+="..."),e},mergeDraw:function(t,e){var n;if(t&&e){var i,a,o;if(e.avatarArr&&t.avatarArr&&(n=t.avatarArr).push.apply(n,r(e.avatarArr)),e.rectArr&&t.rectArr)(i=t.rectArr).push.apply(i,r(e.rectArr));if(e.textArr&&t.textArr)(a=t.textArr).push.apply(a,r(e.textArr));if(e.imgArr&&t.imgArr)(o=t.imgArr).push.apply(o,r(e.imgArr))}},getPrefixInfo:function(r){var t=r.sc,e=r.wish,i=r.cat,a="",o="",u="",f="",l=0;return i&&(i=i.replace(/,/g," / ")),t>0?(a="猫眼评分",o=t,u="#666666",f="#FAAF00",l+=5):(e>50?(a=e,o="人想看",l+=15,u="#FAAF00"):(a="",o=i),f="#666666"),{prefix:a,suffix:o,prefixColor:u,suffixColor:f,prefixWidth:l+=n(a,"26px PingFangSC-Regular")}}}}();
},{isPage:false,isComponent:false,currentFile:'pages/playyard/my-activity/scripts/_common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/playyard/script/_dating-hall.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.body&&4===t.body.code&&e&&e.logout(),t}Object.defineProperty(exports,"__esModule",{value:!0}),exports.checkUserValid=t,exports.fetchDataByIp=function(t){return e.request().get("/lbentertainment/team/ip/list.json").host("playyard").query(t).header({"content-type":"application/json"}).end().then((function(t){return t&&t.body}))},exports.fetchDataByCity=function(t){return e.request().get("/lbentertainment/team/city/list.json").host("playyard").header({"content-type":"application/json"}).query(t).end().then((function(t){return t&&t.body}))},exports.fetchCouponList=function(t,o){return e.request().get("/lbentertainment/coupon/configList.json").host("playyard").query({ipId:t,cityId:o,sellChannel:n}).header({"content-type":"application/json"}).end().then((function(t){return t&&t.body&&t.body.data}))},exports.fetchInitiatorInfo=function(){return e.request().get("/lbentertainment/member/latestInfo.json").host("playyard").token().end().then(t).then((function(t){return t&&t.body&&t.body.data}))},exports.createActivity=function(t){return e.request().post("/lbentertainment/team/create.json").host("playyard").send(t).token().header({"content-type":"application/json"}).end().then((function(t){return t&&t.body&&t.body}))};var e=getApp(),n=7}();
},{isPage:false,isComponent:false,currentFile:'pages/playyard/script/_dating-hall.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/playyard/script/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getUserName=void 0;var e;exports.getUserName=(e=function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(o,i){try{var u=t[o](i),a=u.value}catch(e){return void n(e)}if(!u.done)return Promise.resolve(a).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(a)}("next")}))}}(regeneratorRuntime.mark((function e(){var n,o;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n="",e.next=3,(0,t.fetchInitiatorInfo)();case 3:return o=e.sent,n=o&&o.nickname?o.nickname:r.getPropSafely("$user.nickName",r,"")||r.getPropSafely("$user.wxUserInfo.userInfo.nickName",r,""),e.abrupt("return",n);case 6:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)});exports.getProjectList=function(e){var t=(r.$user||{}).token;return r.request().get("/lbentertainment/project/list.json").host("playyard").query({ipId:e,sellChannel:o}).header({"content-type":"application/json",token:t}).end().then((function(e){return e&&e.body}))},exports.getTeamGroupInfo=function(e){var t=(r.$user||{}).token;return r.request().get("/lbentertainment/team/group/info.json").host("playyard").query({teamId:e}).header({token:t,"content-type":"application/json"}).end().then((function(e){return e&&e.body}))},exports.joinTeam=function(e,t){var n=r.$user||{},o=n.token,i=n.userId;return r.request().post("/lbentertainment/team/join.json").host("playyard").send({teamId:e,groupChatId:t,inviterUserId:i}).header({"content-type":"application/json",token:o}).end().then((function(e){return e.body}))},exports.formatByByte=function(e,t){if((0,n.getStringByteLength)(e)<=t)return e;for(var r="",o=0;o<e.length&&!((t-=(0,n.getStringByteLength)(e[o]))<0);o++)r+=e[o];return r+"..."},exports.fetchMyActivity=function(e,t,n,o){var i=(r.$user||{}).token;return r.request().get("/api/group/purchase/activity/myActivity.json").host("bargain").query({businessType:e,type:t,offset:n,limit:o}).header({"content-type":"application/json",token:i}).end().then((function(e){return e&&e.body}))},exports.getMyActivityList=function(e,t){return r.request().get("/spotrent/myActivityList.json").query({offset:e,limit:t}).header({"content-type":"application/json",token:r.$user.token}).host("playyard").end().then((function(e){return e&&e.body}))},exports.getShareInfo=function(e){return r.request().get("/spotrent/activity/share.json").query({channelId:r.channelId,activityId:e}).header({"content-type":"application/json",token:r.$user.token}).host("playyard").end().then((function(e){return e&&e.body}))},exports.getShareQr=function(e,t,n){return r.request().get("/ecollection/qrcode").query({activityId:e,activityOrderId:t,movieId:n,type:"booking"}).end().then((function(e){return e&&e.body}))};var t=require("./_dating-hall"),n=require("../../../scripts/utils"),r=getApp(),o=7}();
},{isPage:false,isComponent:false,currentFile:'pages/playyard/script/_index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/playyard/script/_utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.formatWish=exports.refreshList=exports.fetchMovieInfo=exports.getMovieSharePath=exports.getMovieShareInfo=exports.formatMineList=exports.formatTimeDesc=exports.formatResidueTime=exports.formatBtnColor=exports.gotoDetail=exports.handleIpLabel=exports.getShareInfo=exports.getSharePath=exports.fetchShareInfo=exports.drawShareImg=exports.calcLeftTime=void 0;var t,e=require("../coupon/_images"),r=require("../coupon/_constant"),n=require("../constant/_index"),o=require("../../../scripts/utils"),a=require("../../../scripts/config"),i=(t=a)&&t.__esModule?t:{default:t},s=getApp(),u=(exports.calcLeftTime=function(t){var e=t-parseInt((new Date).getTime()/1e3),r=Math.floor(e%60),n=Math.floor(e/60%60),o=Math.floor(e/60/60);return r<10&&(r="0"+r),n<10&&(n="0"+n),o<10&&(o="0"+o),[o,n,r]},exports.drawShareImg=function(t,n){if(!t||t<=0){var o=n===r.BUSINESS_TYPE_MAP.SHOW?e.shareImgs.showShareDefault:e.shareImgs.movieShareDefault;return Promise.resolve(o)}var a=wx.createCanvasContext("yb-pt-share"),i=n===r.BUSINESS_TYPE_MAP.MOVIE?e.shareImgs.movieShareBg:e.shareImgs.showShareBg,u={width:400,height:320,drawType:"image",x:0,y:0,zIndex:1,url:s.img(i,{w:400,h:320,c:0}),backgroundColor:"transparent"},c=String(t/100);a.font="109px FZLTCHJW--GB1-0";var h=Math.ceil(a.measureText(c).width)+20*c.length;a.font="bold 58px FZLTCHJW--GB1-0";var l=200-(h+Math.ceil(a.measureText("元").width)+6)/2,p={activityId:"8114663794FC84415BCC22B241868647",activityKey:"WcqhFlyuWtfToIM6e/K5gPwvpNLg7Q==",drawData:{width:400,height:320,imgArr:[u],textArr:[{drawType:"text",textBaseline:"top",zIndex:2,fontFamily:"FZLTCHJW--GB1-0",fontSize:109,color:"#FFF7E1",letterSpacing:0,textAlign:"left",text:c,x:l,y:60,lineHeight:133,fontWeight:"bold"},{drawType:"text",textBaseline:"top",zIndex:2,fontFamily:"FZLTCHJW--GB1-0",fontSize:58,color:"#FFF7E1",letterSpacing:0,textAlign:"left",text:"元",x:l+h+6,y:95,lineHeight:71,fontWeight:"bold"}]}};return s.request().post("/generateImage").header({"content-type":"application/json"}).proxyhost("rock").send(p).end().then((function(t){return t.body})).then(function(){var t=function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,r){return function n(o,a){try{var i=e[o](a),s=i.value}catch(t){return void r(t)}if(!i.done)return Promise.resolve(s).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(s)}("next")}))}}(regeneratorRuntime.mark((function t(e){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.success){t.next=2;break}return t.abrupt("return",e.data);case 2:return t.abrupt("return","");case 3:case"end":return t.stop()}}),t,void 0)})));return function(e){return t.apply(this,arguments)}}())}),c=exports.fetchShareInfo=function(t){var e=(s.$user||{}).token;return s.request().get("/api/group/purchase/activity/shareInfo.json").host("bargain").query({activityId:t}).header({token:e,"content-type":"application/json"}).end().then((function(t){if(t&&t.body&&t.body.success)return t.body.data}))},h=exports.getSharePath=function(t,e){return"pages/show/mtentry/home?cityId="+e+"&"+s.shareParams({redirect:"/pages/playyard/coupon/group?fromShare=1&activityId="+t,utm_source:"share_wallet"})},l=(exports.getShareInfo=function(t,e,r){return new Promise((function(n,o){c(t).then((function(a){var i=a||{},s=i.shareText,c=i.couponAmount,l=i.businessType,p=r||h(t,e);a?u(c,l).then((function(t){n({title:s,path:p,imageUrl:t})})).catch((function(t){o(t.message)})):n({path:p})})).catch((function(t){o(t.message)}))}))},exports.handleIpLabel=function(t){if(!t||!t.length)return t;var e=t,r=wx.createCanvasContext("yb-ip-label");r.font=s.rpx2px(24)+"px PingFangSC-Regular";for(var n=e.length-1;n>=0;n--){var o=Math.ceil(r.measureText(e.join("")).width)+e.length*s.rpx2px(18);s.rpx2px(438)<o&&e.pop()}return e},exports.gotoDetail=function(t,e,r){switch(t){case n.IP_TYPE.SHOW:var o=(e||{}).projectId;s.goto("/pages/show/detail/index?id="+o+(r?"&cityId="+r:""));break;case n.IP_TYPE.MOVIE:break;case n.IP_TYPE.CLOSE_HOUSE:var a=(e||{}).redirectUrl;s.goto(a)}},exports.formatBtnColor=function(t,e){return n.BTN_WHITE.includes(t)?"handle-white":e?"handle-black":"handle-gray"}),p=exports.formatResidueTime=function(t){var e="",r=t/60/60;if(t<=0)e="00:00:00";else if(r<1){var n=t%3600/60,o=t%60;e=f(Math.floor(n),2)+":"+f(Math.floor(o),2)}else if(r<=48){var a=t%3600/60,i=t%60;e=f(Math.floor(r),2)+":"+f(Math.floor(a),2)+":"+f(Math.floor(i),2)}else{var s=r/24;e=Math.floor(s)+"天"}return e},f=function(t,e){for(var r=String(t);r.length<e;)r="0"+t;return r},d=exports.formatTimeDesc=function(t){var e="",r=t.button,a=r.status,i=r.isClick;return t.countDown>=0&&(a===n.ACTIVITY_BTN.JOIN_NOW.value||a===n.ACTIVITY_BTN.INVITE_FRIENDS.value)?e=t.residueTime+"后截止":t.countDown>=0&&a===n.ACTIVITY_BTN.PAY_ONCE.value?e=t.residueTime+"后过期":a!==n.ACTIVITY_BTN.ONLINE_SEAT.value||i||(e="预计"+(0,o.formatDate)(t.seatTime,"MM月dd日 hh:mm")+"前开启"),e},m=(exports.formatMineList=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return t&&t.length?t.map((function(t){return t.btnClass=l(t.button.status,t.button.isClick),t.residueTime=p(t.countDown),t.timeDesc=d(t),t.formatPrice=Math.round(t.price/100*100)/100,t.expectStartTime&&(t.formatExpectTime=(0,o.formatDate)(t.expectStartTime,"yyyy年MM月dd日 hh:mm")),t.activityStatusContent.includes("%s")?(t.activityStatusDesc=t.activityStatusContent.split("%s"),t.statusDescLen=t.activityStatusDesc.length):(t.activityStatusDesc=t.activityStatusContent,t.statusDescLen=0),t})):[]},exports.getMovieShareInfo=function(t,e,r){return new Promise((function(r,o){m(t).then((function(o){var a=o.movieInfo||{},s=a.name,u=a.imageUrl,c="https://"+n.I_LINK[i.default.getEnv()]+"/asgard/booking/activity-detail?activityId="+e+"&movieId="+t;r({title:"邀你一起来看《"+s+"》",imageUrl:u,path:"pages/webview/webview?url="+encodeURIComponent(c)})})).catch((function(t){o(t.message)}))}))},exports.getMovieSharePath=function(t,e){return"pages/show/mtentry/home?cityId="+e+"&"+s.shareParams({redirect:"/pages/playyard/coupon/group?fromShare=1&activityId="+t,utm_source:"share_wallet"})},exports.fetchMovieInfo=function(t){var e=(s.$user||{}).token;return s.request().get("/spotrent/movieInfo.json").query({movieId:t,isProject:!1}).header({token:e,"content-type":"application/json"}).host("playyard").end().then((function(t){if(t&&t.body&&t.body.success)return t.body.data}))});exports.refreshList=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return t.length?!!t.some((function(t){return t.countDown>=0&&(t.button.status===n.ACTIVITY_BTN.INVITE_FRIENDS.value||t.button.status===n.ACTIVITY_BTN.JOIN_NOW.value||t.button.status===n.ACTIVITY_BTN.PAY_ONCE.value||t.button.status===n.ACTIVITY_BTN.ONLINE_SEAT.value&&!t.button.isClick)}))&&t.map((function(t){return t.countDown>=0&&(t.residueTime=p(t.countDown-1),t.countDown=t.countDown-1,t.timeDesc=d(t),t.countDown<=0&&(t.button.status===n.ACTIVITY_BTN.INVITE_FRIENDS.value||t.button.status===n.ACTIVITY_BTN.JOIN_NOW.value||t.button.status===n.ACTIVITY_BTN.PAY_ONCE.value)&&(t.button.isClick=!1,t.btnClass=l(t.button.status,t.button.isClick))),t})):[]},exports.formatWish=function(t){var e=parseInt(t,10).toString(),r=e.length;if(r<=3)return e;var n=r%3;return n>0?e.slice(0,n)+","+e.slice(n,r).match(/\d{3}/g).join(","):e.slice(n,r).match(/\d{3}/g).join(",")}}();
},{isPage:false,isComponent:false,currentFile:'pages/playyard/script/_utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/playyard/share/_common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,n){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,n){var e=[],r=!0,i=!1,o=void 0;try{for(var a,l=t[Symbol.iterator]();!(r=(a=l.next()).done)&&(e.push(a.value),!n||e.length!==n);r=!0);}catch(t){i=!0,o=t}finally{try{!r&&l.return&&l.return()}finally{if(i)throw o}}return e}(t,n);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n={0:14.399993896484375,1:9.623992919921875,2:14.399993896484375,3:14.399993896484375,4:14.399993896484375,5:14.399993896484375,6:14.399993896484375,7:13.12799072265625,8:14.399993896484375,9:14.399993896484375," ":7.9919891357421875,"!":7.9919891357421875,'"':10.24798583984375,"#":14.399993896484375,$:14.399993896484375,"%":23.279998779296875,"&":17.423995971679688,"'":5.855987548828125,"(":7.9919891357421875,")":7.9919891357421875,"*":12.143997192382812,"+":14.519989013671875,",":6.33599853515625,"-":14.519989013671875,".":6.33599853515625,"/":12,":":6.33599853515625,";":6.33599853515625,"<":14.519989013671875,"=":14.519989013671875,">":14.519989013671875,"?":12.887985229492188,"@":20.591995239257812,A:15.767990112304688,B:16.24798583984375,C:17.47198486328125,D:16.943984985351562,E:15.287994384765625,F:13.847991943359375,G:17.951995849609375,H:17.279998779296875,I:5.68798828125,J:12.407989501953125,K:16.55999755859375,L:14.11199951171875,M:21.167999267578125,N:17.255996704101562,O:18.407989501953125,P:15.407989501953125,Q:18.407989501953125,R:16.2239990234375,S:15.167999267578125,T:14.855987548828125,U:17.135986328125,V:15.33599853515625,W:22.319992065429688,X:15.287994384765625,Y:15.887985229492188,Z:14.975997924804688,"[":7.9919891357421875,"]":7.9919891357421875,"^":12.431991577148438,_:12,"`":7.9919891357421875,a:13.415985107421875,b:14.063995361328125,c:13.12799072265625,d:14.063995361328125,e:13.319992065429688,f:8.951995849609375,g:14.183990478515625,h:13.343994140625,i:6.1439971923828125,j:6.407989501953125,k:12.695999145507812,l:5.6399993896484375,m:20.519989013671875,n:13.415985107421875,o:14.063995361328125,p:14.063995361328125,q:14.063995361328125,r:8.759994506835938,s:12.1199951171875,t:8.519989013671875,u:13.439987182617188,v:11.5679931640625,w:18.1199951171875,x:12.215988159179688,y:11.90399169921875,z:11.68798828125,"{":7.9919891357421875,"|":4.67999267578125,"}":7.9919891357421875,"~":12,"":0},e=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null,i=wx.createCanvasContext("shareCanvas");r&&(i.font=r);var o=i.measureText(e.toString()).width;if(void 0===o&&(o=0,r)){var a=r.split(" "),l=t(a,2),u=l[0],g=(l[1],parseInt(u));if(g)for(var h=g/24,s=0;s<e.length;s++)o+=n[e[s]]?n[e[s]]/2*h:24*h}return o},r=function(t){for(var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:299,r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:10,i=t.match(/[a-z]+[\-\']?[a-z]*/gi),o=t.split("\n"),a="",l=0,u=0,g=0,h=[],s=n+1,f=new RegExp("^[ ]+$"),v=function(t){f.test(t)&&g++,e(a+t,r+"px PingFangSC-Regular")+g<=s?a+=t:(g=0,h.push(a),a=t)},c=0;c<o.length;c++)for(l=0,o[c].length||h.push("");l<o[c].length;){var d=o[c][l],p=/[a-zA-Z]/.test(d);if(p)o[c].substring(l,l+i[u].length)==i[u]&&(v(i[u]),l+=i[u].length,u++);else if(d.charCodeAt(0)>=55296&&d.charCodeAt(0)<=56319){var b=o[c].substring(l,l+2);v(b),l+=2}else v(o[c][l]),l++;l==o[c].length&&(h.push(a),a="")}return h},i=function(t){return function(t){return[0,1,2,3,4][Math.ceil(t.length/8)]}(parseInt(t,16).toString(2))};module.exports={getTextWidth:e,getContentTextList:r,get2RowsList:function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2,e=arguments.length>2&&void 0!==arguments[2]?arguments[2]:299;if(t){var i=[],o=r(t,e);return o.map((function(t,e){var r=o.length,a=t.length,l=t;1===e&&r>n&&(a>15?l=l.substring(0,a-3)+"...":l+="..."),e<n&&i.push(l)})),i}},cutstr:function(t,n){for(var e="",r=!1,o=0,a=0,l=0,u=0;u<t.length;u++){var g=t.codePointAt(u).toString(16);if(g.length>4&&1+ ++u<t.length&&(r="200d"==t.codePointAt(u+1).toString(16)),r){if(o+=i(g),u==t.length-1){if(!((a+=o)<=n))break;e+=t.substr(l,u-l+1)}}else{if(0!=o){if(a+=o,!((a+=i(g))<=n))break;e+=t.substr(l,u-l+1),l=u+1,o=0;continue}if(!((a+=i(g))<=n))break;e+=g.length<=4?t[u]:t[u-1]+t[u],l=u+1}}return e.length<t.length&&(e+="..."),e}}}();
},{isPage:false,isComponent:false,currentFile:'pages/playyard/share/_common.js'});$gwx51_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_0 || [];
function gz$gwx51_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fetchRulesData'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_0=true;
var x=['./pages/playyard/activity-rules/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_0_1()
var oD=e_[x[0]].j
var fE=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,fE)
_ic(x[1],e_,x[0],e,s,r,gg);
oD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/activity-rules/index.wxml'] = [$gwx51_XC_0, './pages/playyard/activity-rules/index.wxml'];else __wxAppCode__['pages/playyard/activity-rules/index.wxml'] = $gwx51_XC_0( './pages/playyard/activity-rules/index.wxml' );
	;__wxRoute = "pages/playyard/activity-rules/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/playyard/activity-rules/index.js";define("pages/playyard/activity-rules/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({data:{rules:[],exception:{type:0}},onLoad:function(){this.fetchRulesData()},fetchRulesData:function(){var e=this;this.loading(!0),t.request().get("/api/group/purchase/activity/rule.json").host("bargain").end().then((function(t){if(!(t&&t.body&&t.body.data&&t.body.data.rule))throw new Error("api/group/purchase/activity/rule.json获取活动规则失败 "+t);e.setData({rules:t.body.data.rule,exception:{type:0}}),e.loading(!1)})).catch((function(t){e.setData({exception:{type:2}}),e.toast("网络请求出错，请稍后重试"),e.reportError(t),e.loading(!1)}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/playyard/activity-rules/index.js'});require("pages/playyard/activity-rules/index.js");$gwx51_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_1 || [];
function gz$gwx51_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gotoActivityDetail'])
Z([3,'coupon-item scroll-view-stats'])
Z([3,'b_movie_mfaota6j_mc'])
Z([[8],'custom',[[9],[[8],'yb_activity_id',[[6],[[7],[3,'couponInfo']],[3,'activityId']]],[[8],'tag_id',[[6],[[6],[[7],[3,'ACTIVITY_STATUS_DESC']],[[6],[[7],[3,'couponInfo']],[3,'activityStatus']]],[3,'content']]]]])
Z([3,'b_movie_mfaota6j_mv'])
Z([[2,'+'],[1,'coupon-item'],[[6],[[7],[3,'couponInfo']],[3,'activityId']]])
Z(z[3])
Z([[6],[[7],[3,'couponInfo']],[3,'activityId']])
Z([[6],[[7],[3,'btnInfo']],[3,'isShowMask']])
Z([3,'member-list'])
Z([3,'avatarUrl'])
Z([[6],[[7],[3,'couponInfo']],[3,'avatarList']])
Z([3,'index'])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'couponInfo']],[3,'emptyCount']],[1,0]])
Z([3,'coupon-status'])
Z([[6],[[7],[3,'btnInfo']],[3,'isDisabled']])
Z([[2,'&&'],[[6],[[7],[3,'btnInfo']],[3,'isShowCountDown']],[[7],[3,'leftTime']]])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_1=true;
var x=['./pages/playyard/component/coupon-item/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_1_1()
var hG=_mz(z,'view',['data-no_repeat_view',-1,'catchtap',0,'class',1,'data-val_bid',1,'data-val_lab',2,'data-view_bid',3,'data-view_key',4,'data-view_lab',5,'key',6],[],e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,8,e,s,gg)){oH.wxVkey=1
}
var cI=_n('view')
_rz(z,cI,'class',9,e,s,gg)
var lK=_v()
_(cI,lK)
var aL=function(eN,tM,bO,gg){
var xQ=_v()
_(bO,xQ)
if(_oz(z,13,eN,tM,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
return bO
}
lK.wxXCkey=2
_2z(z,11,aL,e,s,gg,lK,'avatarUrl','index','index')
var oJ=_v()
_(cI,oJ)
if(_oz(z,14,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(hG,cI)
var oR=_n('view')
_rz(z,oR,'class',15,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,16,e,s,gg)){fS.wxVkey=1
}
else{fS.wxVkey=2
var cT=_v()
_(fS,cT)
if(_oz(z,17,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
}
fS.wxXCkey=1
_(hG,oR)
oH.wxXCkey=1
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/component/coupon-item/_index.wxml'] = [$gwx51_XC_1, './pages/playyard/component/coupon-item/_index.wxml'];else __wxAppCode__['pages/playyard/component/coupon-item/_index.wxml'] = $gwx51_XC_1( './pages/playyard/component/coupon-item/_index.wxml' );
	;__wxRoute = "pages/playyard/component/coupon-item/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/playyard/component/coupon-item/_index.js";define("pages/playyard/component/coupon-item/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,n){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,n){var o=[],i=!0,e=!1,a=void 0;try{for(var s,r=t[Symbol.iterator]();!(i=(s=r.next()).done)&&(o.push(s.value),!n||o.length!==n);i=!0);}catch(t){e=!0,a=t}finally{try{!i&&r.return&&r.return()}finally{if(e)throw a}}return o}(t,n);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=Object.assign||function(t){for(var n=1;n<arguments.length;n++){var o=arguments[n];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(t[i]=o[i])}return t},o=require("../../script/_utils"),i=require("../../constant/_index"),e={text:"",isShowMask:!0,isDisabled:!1,isShowCountDown:!1,isShare:!1,onclick:function(){}},a=getApp();a.MovieComponent({properties:{couponInfo:{type:Object,value:{}}},data:{ACTIVITY_STATUS_DESC:i.ACTIVITY_STATUS_DESC,btnInfo:n({},e)},observers:{couponInfo:function(){this.handleCouponBtnStatus()}},methods:{handleCouponBtnStatus:function(){var t=this.properties.couponInfo.activityStatus;switch(this.setData({btnInfo:n({},e)}),t){case i.ACTIVITY_STATUS.SUCCESS:this.handleSuccess();break;case i.ACTIVITY_STATUS.ONGOING:this.handleOngoing();break;case i.ACTIVITY_STATUS.FAILED:this.handleFailed()}},handleSuccess:function(){var t=this,n=this.data.btnInfo,o=this.properties.couponInfo,i=o.couponStatus,e=o.cityId,a=o.externalId,s=o.ipName,r=void 0===s?"":s,c=o.ipType;1===i||3===i?(n.text="去使用",n.isShowMask=!1,n.onclick=function(){1===i?t.toast("优惠券正在路上啦，请稍后再试~"):t.triggerEvent("gotoProject",{ipName:r,ipType:c,cityId:e,ipId:a})}):2===i?(n.text="已使用",n.isDisabled=!0):(n.text="优惠券已过期",n.isDisabled=!0),this.setData({btnInfo:n})},handleOngoing:function(){var t=this.data.btnInfo,n=this.properties.couponInfo.activityEndTime;t.text="分享领券",t.isShowCountDown=!0,t.isShowMask=!1,t.isShare=!0,this.initCountDown(n),this.setData({btnInfo:t})},handleFailed:function(){var t=this.data.btnInfo,n=this.properties.couponInfo,o=n.goodsStatus,i=n.groupStatus,e=n.couponStockStatus,s=n.ongoingActivityId,r=n.goodsId,c=n.groupId,u=n.cityId;1===o&&1===i&&1===e?s>0?(t.text="已重新发起",t.isDisabled=!0):(t.text="重新发起",t.onclick=function(){a.goto("/pages/playyard/coupon/group?groupId="+c+"&goodsId="+r+"&cityId="+u)}):2===e?(t.text="优惠券被抢光了",t.isDisabled=!0):(t.text="看看其他活动",t.onclick=function(){var t=a.getPropSafely("$location.city.id",a,1);a.set("curYbCityId",t),a.goto("/pages/show/mtentry/home")}),this.setData({btnInfo:t})},initCountDown:function(t){var n=this;this.computeLeftTime(t),this.timer=setInterval((function(){return n.computeLeftTime(t)}),1e3)},computeLeftTime:function(n){if(n-(new Date).getTime()/1e3<0){clearInterval(this.timer);var i=this.data.btnInfo;i.isShowCountDown=!1,this.setData({btnInfo:i}),this.triggerEvent("onTimesup")}else{var e=(0,o.calcLeftTime)(n),a=t(e,3),s=a[0],r=a[1],c=a[2];this.setData({leftTime:s+":"+r+":"+c+" "})}},onBtnClick:function(){this.data.btnInfo.onclick()},gotoActivityDetail:function(){if(!this.data.btnInfo.isDisabled){var t=this.properties.couponInfo.activityId;a.goto("/pages/playyard/coupon/group?activityId="+t)}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/playyard/component/coupon-item/_index.js'});require("pages/playyard/component/coupon-item/_index.js");$gwx51_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_2 || [];
function gz$gwx51_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'_closeModal'])
Z([3,'doNothing'])
Z([3,'share-modal'])
Z([[7],[3,'animationData']])
Z(z[2])
Z([a,[3,'share-content '],[[2,'?:'],[[7],[3,'isIphoneSpecial']],[1,'iphoneSpecial'],[1,'']]])
Z([[7],[3,'showSaveImgBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_2=true;
var x=['./pages/playyard/component/share/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_2_1()
var oV=_v()
_(r,oV)
if(_oz(z,0,e,s,gg)){oV.wxVkey=1
var cW=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var oX=_mz(z,'view',['animation',4,'catchtap',1,'class',2],[],e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,7,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
_(cW,oX)
_(oV,cW)
}
oV.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/component/share/_index.wxml'] = [$gwx51_XC_2, './pages/playyard/component/share/_index.wxml'];else __wxAppCode__['pages/playyard/component/share/_index.wxml'] = $gwx51_XC_2( './pages/playyard/component/share/_index.wxml' );
	;__wxRoute = "pages/playyard/component/share/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/playyard/component/share/_index.js";define("pages/playyard/component/share/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i])}return t},a=getApp();Component({data:{isShow:!1,isIphoneSpecial:a.isIphoneSpecial},properties:{showSaveImgBtn:{type:Boolean,value:!0},hideCallback:{type:null,value:null},teamDetail:{type:Object,value:{}},copyUrl:{type:String,value:""}},methods:{_closeModal:function(){this.hide()},_jumpToShare:function(){var t=this.data,e=t.cityId,i=t.teamId;this.hide(),a.goto("/pages/playyard/share/index?teamId="+i+"&cityId="+e)},_copyText:function(t){var a=t.currentTarget.dataset.copyurl;wx.setClipboardData({data:a,success:function(){wx.showToast({title:"链接复制成功",icon:"none"})}})},doNothing:function(){},hide:function(t){var a=this,e=this.data.hideCallback;this.setData({isShow:!1},(function(){e&&"function"==typeof e&&e(t),a.triggerEvent("dialogshow",!1,{bubbles:!1})}))},show:function(a){var e=this,i=wx.createAnimation({duration:300,timingFunction:"ease",delay:0}),n=this.data.isIphoneSpecial?138:108;i.translateY(n).step(),this.setData(t({animationData:i.export(),isShow:!0},a),(function(){e.triggerEvent("dialogshow",!0,{bubbles:!1})})),setTimeout((function(){i.translateY(0).step(),e.setData({animationData:i.export()})}),100)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/playyard/component/share/_index.js'});require("pages/playyard/component/share/_index.js");$gwx51_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_3 || [];
function gz$gwx51_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_3=true;
var x=['./pages/playyard/component/toast/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_3_1()
var t1=_v()
_(r,t1)
if(_oz(z,0,e,s,gg)){t1.wxVkey=1
}
t1.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/component/toast/_index.wxml'] = [$gwx51_XC_3, './pages/playyard/component/toast/_index.wxml'];else __wxAppCode__['pages/playyard/component/toast/_index.wxml'] = $gwx51_XC_3( './pages/playyard/component/toast/_index.wxml' );
	;__wxRoute = "pages/playyard/component/toast/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/playyard/component/toast/_index.js";define("pages/playyard/component/toast/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},i=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var o=arguments[i];for(var n in o)Object.prototype.hasOwnProperty.call(o,n)&&(t[n]=o[n])}return t},o=getApp(),n={type:"",text:"",imageUrl:"",maskCloseable:!1,duration:2e3};Component({data:{show:!1},methods:{hideToast:function(){this.setData(i({show:!1},n))},showToast:function(i,o){var s=this;if("string"==typeof i){var e={type:"text",text:i};this.setData(e)}"object"===(void 0===i?"undefined":t(i))&&(i.type=i.type||"text",this.setData(i)),this.setData({show:!0});var a=i.duration,h=void 0===a?n.duration:a;if(h){var r=null;r&&clearTimeout(r),r=setTimeout((function(){s.hideToast(),o&&"function"==typeof o&&o()}),h)}}},created:function(){this.isBind||(o.on("SHOW_TOAST",this.showToast.bind(this)),o.on("HIDE_TOAST",this.hideToast.bind(this)),this.isBind=!0)},attached:function(){this.setData(n)},pageLifetimes:{show:function(){this.isBind||(o.on("SHOW_TOAST",this.showToast.bind(this)),o.on("HIDE_TOAST",this.hideToast.bind(this)),this.isBind=!0)},hide:function(){o.off("SHOW_TOAST"),o.off("HIDE_TOAST"),this.isBind=!1}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/playyard/component/toast/_index.js'});require("pages/playyard/component/toast/_index.js");$gwx51_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_4 || [];
function gz$gwx51_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'backImageStyle']])
Z([[7],[3,'beforeBackHooks']])
Z([a,[3,'background: '],[[7],[3,'navBackground']],[3,'; ']])
Z([3,'customNavigtaion'])
Z([[7],[3,'navigationText']])
Z([[7],[3,'navigationTextStyle']])
Z([3,'onPullDownRefresh'])
Z([3,'onPageScroll'])
Z([3,'py-coupon'])
Z([1,100])
Z([1,true])
Z(z[9])
Z([[7],[3,'refresherTriggered']])
Z([3,'height: 100vh'])
Z([[2,'!'],[[7],[3,'groupInfoLoading']]])
Z([3,'py-coupon-body'])
Z([3,'visitProject'])
Z([3,'ip scroll-view-stats'])
Z([3,'b_movie_x269s8o9_mc'])
Z([[8],'custom',[[7],[3,'bidCustom']]])
Z([3,'b_movie_x269s8o9_mv'])
Z(z[19])
Z([3,'ip-info'])
Z([[2,'&&'],[[6],[[7],[3,'ipInfo']],[3,'ipLabel']],[[6],[[6],[[7],[3,'ipInfo']],[3,'ipLabel']],[3,'length']]])
Z([3,'tag'])
Z([[6],[[7],[3,'ipInfo']],[3,'ipLabel']])
Z([3,'index'])
Z([[2,'!='],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'ipInfo']],[3,'ipLabel']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'ipInfo']],[3,'showPrice']])
Z([3,'activity'])
Z([[2,'!'],[[7],[3,'acInfoLoading']]])
Z([3,'activity-detail'])
Z([[7],[3,'showSuccessIcon']])
Z([[7],[3,'users']])
Z(z[26])
Z([3,'user'])
Z([[6],[[7],[3,'item']],[3,'userId']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'userType']],[1,'master']])
Z([[7],[3,'showCountdown']])
Z([[7],[3,'showBanner']])
Z([[9],[[9],[[8],'projectList',[[7],[3,'projectList']]],[[8],'ipName',[[7],[3,'ipName']]]],[[8],'closeModalIcon',[[7],[3,'closeModalIcon']]]])
Z([3,'project-select'])
Z([[7],[3,'isShowSuccessModal']])
Z([3,'closeHintDialog'])
Z([3,'hint-dialog'])
Z(z[44])
Z([[7],[3,'isShowHintDialog']])
Z([1,false])
Z([3,'onRefresh'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[50])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_4=true;
var x=['./pages/playyard/coupon/group.wxml','../component/project-select/_index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_4_1()
var b3=e_[x[0]].i
var o4=e_[x[0]].j
_ai(b3,x[1],e_,x[0],1,1)
var o6=_mz(z,'custom-navigation',['showBackImage',-1,'backImageStyle',0,'beforeBackHooks',1,'customStyle',1,'id',2,'navigationText',3,'navigationTextStyle',4],[],e,s,gg)
_(r,o6)
var f7=_mz(z,'scroll-view',['scrollY',-1,'bindrefresherrefresh',6,'bindscroll',1,'class',2,'lowerThreshold',3,'refresherEnabled',4,'refresherThreshold',5,'refresherTriggered',6,'style',7],[],e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,14,e,s,gg)){c8.wxVkey=1
var h9=_n('view')
_rz(z,h9,'class',15,e,s,gg)
var cAB=_mz(z,'view',['catchtap',16,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'data-view_lab',5],[],e,s,gg)
var oBB=_n('view')
_rz(z,oBB,'class',22,e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,23,e,s,gg)){lCB.wxVkey=1
var tEB=_v()
_(lCB,tEB)
var eFB=function(oHB,bGB,xIB,gg){
var fKB=_v()
_(xIB,fKB)
if(_oz(z,27,oHB,bGB,gg)){fKB.wxVkey=1
}
fKB.wxXCkey=1
return xIB
}
tEB.wxXCkey=2
_2z(z,25,eFB,e,s,gg,tEB,'tag','index','index')
}
var aDB=_v()
_(oBB,aDB)
if(_oz(z,28,e,s,gg)){aDB.wxVkey=1
}
lCB.wxXCkey=1
aDB.wxXCkey=1
_(cAB,oBB)
_(h9,cAB)
var cLB=_n('view')
_rz(z,cLB,'class',29,e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,30,e,s,gg)){hMB.wxVkey=1
var oNB=_n('view')
_rz(z,oNB,'class',31,e,s,gg)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,32,e,s,gg)){cOB.wxVkey=1
}
var lQB=_v()
_(oNB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_n('view')
_rz(z,xWB,'class',35,eTB,tSB,gg)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,36,eTB,tSB,gg)){oXB.wxVkey=1
var fYB=_v()
_(oXB,fYB)
if(_oz(z,37,eTB,tSB,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
}
else{oXB.wxVkey=2
}
oXB.wxXCkey=1
_(bUB,xWB)
return bUB
}
lQB.wxXCkey=2
_2z(z,33,aRB,e,s,gg,lQB,'item','index','index')
var oPB=_v()
_(oNB,oPB)
if(_oz(z,38,e,s,gg)){oPB.wxVkey=1
}
cOB.wxXCkey=1
oPB.wxXCkey=1
_(hMB,oNB)
}
else{hMB.wxVkey=2
}
hMB.wxXCkey=1
_(h9,cLB)
var o0=_v()
_(h9,o0)
if(_oz(z,39,e,s,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
_(c8,h9)
}
c8.wxXCkey=1
_(r,f7)
var cZB=_v()
_(r,cZB)
var h1B=_oz(z,41,e,s,gg)
var o2B=_gd(x[0],h1B,e_,d_)
if(o2B){
var c3B=_1z(z,40,e,s,gg) || {}
var cur_globalf=gg.f
cZB.wxXCkey=3
o2B(c3B,c3B,cZB,gg)
gg.f=cur_globalf
}
else _w(h1B,x[0],1,5082)
var x5=_v()
_(r,x5)
if(_oz(z,42,e,s,gg)){x5.wxVkey=1
}
var o4B=_mz(z,'dialog',['bindtap',43,'customClass',1,'id',2,'isShow',3,'isShowCloseBtn',4],[],e,s,gg)
_(r,o4B)
var l5B=_mz(z,'exception',['bindrefresh',48,'errMsg',1,'type',2,'visible',3],[],e,s,gg)
_(r,l5B)
var a6B=_n('toast')
_(r,a6B)
_ic(x[2],e_,x[0],e,s,r,gg);
x5.wxXCkey=1
b3.pop()
o4.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/coupon/group.wxml'] = [$gwx51_XC_4, './pages/playyard/coupon/group.wxml'];else __wxAppCode__['pages/playyard/coupon/group.wxml'] = $gwx51_XC_4( './pages/playyard/coupon/group.wxml' );
	;__wxRoute = "pages/playyard/coupon/group";__wxRouteBegin = true;__wxAppCurrentFile__="pages/playyard/coupon/group.js";define("pages/playyard/coupon/group.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var i=t.apply(this,arguments);return new Promise((function(t,e){return function o(n,a){try{var s=i[n](a),r=s.value}catch(t){return void e(t)}if(!s.done)return Promise.resolve(r).then((function(t){o("next",t)}),(function(t){o("throw",t)}));t(r)}("next")}))}}var i,e=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var e=arguments[i];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t},o=function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,i){var e=[],o=!0,n=!1,a=void 0;try{for(var s,r=t[Symbol.iterator]();!(o=(s=r.next()).done)&&(e.push(s.value),!i||e.length!==i);o=!0);}catch(t){n=!0,a=t}finally{try{!o&&r.return&&r.return()}finally{if(n)throw a}}return e}(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=require("./_constant"),a=require("./_images"),s=require("../../../scripts/md5"),r=(i=s)&&i.__esModule?i:{default:i},c=require("../script/_utils"),u=require("../component/toast/_toast"),d=require("../../../scripts/utils"),h=getApp(),S={val_cid:"c_movie_qdcmid46",data:{groupInfoLoading:!0,acInfoLoading:!0,customBtns:[],backImageStyle:"",navigationText:"",navigationTextStyle:"",exception:{type:0},navBackground:"transparent",refresherTriggered:!1,countdown:[],couponBg:a.couponBg,successIcon:a.successIcon,loadingIcon:a.loadingIcon,lightning:a.lightning,ACTIVITY_STATUS:n.ACTIVITY_STATUS,BTN_STATUS:n.BTN_STATUS,BUSINESS_TYPE_TIP:n.BUSINESS_TYPE_TIP,BTN_TEXT:n.BTN_TEXT,successModalImgs:a.successModalImgs,isShowHintDialog:!1,dialogContent:{title:null,desc:null,btnText:null},closeModalIcon:h.img(a.closeModalIcon,32,32),defaultPoster:h.img(a.defaultPoster,{w:192,h:256,l:0}),inviteText:a.inviteText},onLoad:function(t){var i=this;this.opts=t,this.opts.fromShare&&!h.$user.token?h.checkLogin({success:function(){i.loginAfter()}}):this.loginAfter(),this.firstLoading=!0,this.countdownTimer=null},loginAfter:function(){this.loading(!0);var t=this.opts.activityId;this.hasActivity=!!t,this.getCityId(),this.activityId=t,this.initNavigation("black"),this.initData()},getCityId:function(){var t=this.data.cityId,i=this.opts.cityId?JSON.parse(this.opts.cityId):null;return t||(t=i||h.getPropSafely("city.id",h.$location,1),this.setData({cityId:t})),t},onShow:function(){var t=this;this.firstLoading||setTimeout((function(){t.initData()}),500)},onRefresh:function(){this.loading(!0),this.setData({loading:!0,exception:{type:0}}),this.initData()},onPullDownRefresh:function(){this.initData()},onUnload:function(){this.countdownTimer&&clearInterval(this.countdownTimer)},getFetchAcInfoQuery:function(t){if(t)return{activityId:t};var i=this.opts;return{groupId:i.groupId,goodsId:i.goodsId,cityId:this.getCityId()}},initData:function(){var t=this;Promise.all([this.fetchActivityInfo(this.getFetchAcInfoQuery(this.activityId)),this.fetchGroupInfo()]).then((function(i){var a=o(i,2),s=a[0],r=a[1];if(!s||!r)throw new Error("约玩-拼团活动获取数据失败：/activityInfo.json & /groupInfo.json 参数：activityId-"+t.activityId+" groupId-"+t.opts.groupId);var c=r.groupInfo,u=void 0===c?{}:c,d=r.ipInfo,S=void 0===d?{}:d,T=u.groupStatus,I=h.getPropSafely("goodsList.0.goodsStatus",u);t.groupOnline=T===n.GROUP_STATUS.online&&I===n.GOOD_STATUS.online;var p=t.handleActivityInfo(s,!1),g=t.handleGroupInfoData(r);t.setData(e({},g,p,{bidCustom:{city_id:p.cityId||t.getCityId(),ip_id:S.ipId,group_activity_id:u.groupId}}),(function(){t.firstLoading&&(t.stats("view","b_movie_hn8jw7ax_mv",{custom:t.data.bidCustom}),t.firstLoading=!1)})),t.loading(!1),t.setData({groupInfoLoading:!1,refresherTriggered:!1})})).catch((function(i){t.loading(!1),t.setData({groupInfoLoading:!1,refresherTriggered:!1}),u.showToast("网络请求出错，请稍后重试"),t.setInitStatus(i),t.reportError(i)}))},handleGroupInfoData:function(t){var i=t||{},e=i.ipInfo,o=void 0===e?{}:e,n=i.groupInfo,a=void 0===n?{}:n,s=(a||{}).goodsList,r=void 0===s?[]:s,c=r.length&&r[0]||{},u=c.couponList,d=void 0===u?[]:u,S=c.useRule,T=void 0===S?[]:S;c.couponList=Array.isArray(d)&&d.map((function(t,i){return t.amount=t.amount/100,t.labelBg=0===i?"#FF3895":"#FF8A4B",t}));var I=h.getPropSafely("couponList."+(this.isMaster?"0":"1")+".amount",c,0);if(this.curUserAmount=I||0,Object.keys(o).length){var p=o.projectAmount,g=o.ipPoster,l=o.ipType,f="NaN"!==isNaN(p);o.projectAmount=f?p/100:0,o.showPrice=f,o.ipPoster=h.img(g,{w:192,h:256,l:0}),this.ipType=l}return{curUserAmount:this.curUserAmount,modalCouponClass:String(I).length>=3?"long":"",good:c,ipInfo:o,couponRule:T[0]&&T[0].rule,groupInfo:a}},fetchGroupInfo:function(){var t=(h.$user||{}).token,i=this.opts,e=i.groupId,o=i.activityId,n={};return o?n.activityId=o:(n.groupId=e,n.cityId=this.getCityId()),h.request().get("/api/group/purchase/activity/groupInfo.json").host("bargain").query(n).header({token:t,"content-type":"application/json"}).end().then((function(t){return t&&t.body&&t.body.success?t.body.data:void 0}))},getUserList:function(t,i,e){var o=i;i?(o.userType="master",this.isMaster=i.userId==h.$user.userId):(o={userType:"master",avatar:"https://p0.meituan.net/scarlett/d7339affb1cd1718d451dd0353f43ba016111.png",nickName:"自己",userId:"00000"},this.isMaster=!0);var n=[].concat(o);Array.isArray(e)&&e.length&&(n=n.concat(e));var a=n.length;if(t>a)for(var s=0;s<t-a;s++)n.push({});return n},handleUserJoinedAc:function(t,i){var e=t.activityStatus,o=t.couponStatus,a=t.lackGroupNum,s=(t.couponStockStatus,n.SPELL_INCENTIVE[e]),r="";switch(e){case n.ACTIVITY_STATUS.SUCCESS:r=n.BTN_STATUS.USE_COUPON,o===n.COUPONS_STATUS.NOT_ACCOUNT?this.showSuccessModal():o===n.COUPONS_STATUS.USED?r=n.BTN_STATUS.COUPON_USED:o===n.COUPONS_STATUS.RECEIVED&&this.showSuccessModal();break;case n.ACTIVITY_STATUS.TIME_OUT_FAIL:r=this.isMaster?n.BTN_STATUS.RE_INIT_MINE:n.BTN_STATUS.INIT_MINE;break;case n.ACTIVITY_STATUS.COUPON_EMPTY_FAIL:case n.ACTIVITY_STATUS.GROUP_TIMEOUT_FAIL:r=n.BTN_STATUS.VIEW_OTHER;break;case n.ACTIVITY_STATUS.SPELLING:s=s&&s.replace("lackGroupNum",a),r=n.BTN_STATUS.INVITE}i(s,r)},handleActivityInfo:function(t){var i=this,e=t||{},o=e.activityStatus,s=e.summaryStatus,r=e.actorList,d=void 0===r?[]:r,h=e.initiator,S=e.groupNum,T=e.couponStatus,I=e.businessType,p=e.activityId,g=e.cityId,l=e.couponStockStatus,f=n.JOIN_ERROR_INCENTIVE[s],v=null,y=this.getUserList(S,h,d),A=S-(d.length+1),_=s===n.SUMMARY_STATUS.MASTER_JOINED||s===n.SUMMARY_STATUS.PARTNER_JOINED||s===n.SUMMARY_STATUS.MASTER_COUPON_UNUSED,U=_&&o===n.ACTIVITY_STATUS.SPELLING,m=function(){p&&(i.hasActivity=!0,i.activityId=p,i.setData({beforeBackHooks:i.beforeBackHooks.bind(i)}))};switch(n.JOIN_ERROR_CODE.includes(s)&&u.showToast(n.JOIN_ERROR_TIP[s]),s){case n.SUMMARY_STATUS.MASTER_COUPON_UNUSED:m(),f=n.SPELL_INCENTIVE[o],v=n.BTN_STATUS.USE_COUPON,this.showSuccessModal();break;case n.SUMMARY_STATUS.MASTER_NOT_CREATE:v=n.BTN_STATUS.INVITE,f=n.SPELL_INCENTIVE[n.ACTIVITY_STATUS.NOT_CREATE].replace("lackGroupNum",A);break;case n.SUMMARY_STATUS.MASTER_JOINED:case n.SUMMARY_STATUS.PARTNER_JOINED:case n.SUMMARY_STATUS.AC_FAIL:m(),this.handleUserJoinedAc({activityStatus:o,couponStatus:T,lackGroupNum:A,couponStockStatus:l},(function(t,i){f=t,v=i}));break;case n.SUMMARY_STATUS.SUCCESS_LIMIT:v=n.BTN_STATUS.VIEW_COUPON_LIST;break;case n.SUMMARY_STATUS.ACTIVITY_EXPIRED:case n.SUMMARY_STATUS.FULL:v=n.BTN_STATUS.INIT_MINE;break;case n.SUMMARY_STATUS.HELP_LIMIT:case n.SUMMARY_STATUS.COUPON_EMPTY:case n.SUMMARY_STATUS.GROUP_EXPIRED:v=n.BTN_STATUS.VIEW_OTHER;break;case n.SUMMARY_STATUS.JOIN:var N={activityId:this.activityId};f=n.SPELL_INCENTIVE[o]&&n.SPELL_INCENTIVE[o].replace("lackGroupNum",A),v=n.BTN_STATUS.INVITE,this.joinActivity("join",N)}var b={businessType:I,incentive:f,btnBg:a.inviteBtns[v],btnStatus:v,users:y,showCountdown:U,activityStatus:o,couponStatus:T,acInfoLoading:s==n.SUMMARY_STATUS.JOIN,showBanner:!this.isMaster,showSuccessIcon:o===n.ACTIVITY_STATUS.SUCCESS&&_};if(g&&(b.cityId=g),U){var E=(t||{}).activityEndTime;b.countdownInfo=(0,c.calcLeftTime)(E),this.updateCountdown(E)}return b},updateCountdown:function(t){var i=this;this.countdownTimer&&clearInterval(this.countdownTimer),this.countdownTimer=setInterval((function(){if(t-parseInt((new Date).getTime()/1e3)>=0){var e=(0,c.calcLeftTime)(t);i.setData({countdownInfo:e})}else clearInterval(i.countdownTimer),i.setData({showCountdown:!1,countdownInfo:[]}),i.updateAc(i.activityId)}),1e3)},fetchActivityInfo:function(t){var i=(h.$user||{}).token;return h.request().get("/api/group/purchase/activity/activityInfo.json").host("bargain").query(t).header({token:i,"content-type":"application/json"}).end().then((function(t){if(t&&t.body&&t.body.success)return t.body.data}))},getHeader:function(){return{"X-Channel-ID":h.channelId,token:h.$user&&h.$user.token,"content-type":"application/x-www-form-urlencoded"}},riskWrapper:function(t,i,e){var n=this;h.riskWrapper((function(a){var s=o(a,3),c=s[0],u=s[1],S=s[2];u.uuid=h.$uuidV2;var T=h.$user.token,I=h.$user.openId,p=h.$uuidV2,g=h.clientType||"",l=n.getCityId(),f=h.version,v=h.isIphone?"iphone":"android",y=Date.parse(new Date)/1e3,A="";if("join"===e){var _=i.activityId;A=d.stringConcat(JSON.stringify(u),I,T,y,_)}else{var U=i.goodsId,m=i.groupId;A=d.stringConcat(JSON.stringify(u),I,T,y,U,m)}A=(0,r.default)(A),t({token:T,openId:I,code:c.code,uuid:p,deviceInfoByQQ:u,sign:A,time_stamp:y,clientType:g,cityId:l,wechatFingerprint:S,version:f,utmMedium:v})}))},joinAcFail:function(t){var i=t.code,e=t.err_msg;n.CREATE_ERROR_CODE.HELP_LIMIT.includes(i)?this.showHintDialog():u.showToast(e)},updateAc:function(t){var i=this;return this.fetchActivityInfo({activityId:t}).then((function(t){var e=i.handleActivityInfo(t);return i.setData(e),e}))},joinActivity:function(t,i){var o=this;if(!this.joinAcLoading){this.joinAcLoading=!0;var n="join"===t?"/api/group/purchase/activity/join.json":"/api/group/purchase/activity/launch.json";return new Promise((function(s,r){o.riskWrapper((function(c){var d=c.deviceInfoByQQ,S=c.sign,T=c.time_stamp,I=c.clientType,p=c.cityId,g=c.wechatFingerprint,l=c.version,f=c.utmMedium,v=c.uuid,y=c.openId;h.request().post(n).host("bargain").header(e({},o.getHeader(),{openId:y,uuid:v})).send(e({},i,{deviceInfoByQQ:d,sign:S,time_stamp:T,clientType:I,cityId:p,wechatFingerprint:g,version:l,utmMedium:f})).end().then((function(i){if(i&&i.body&&i.body.success){var e=null;if("join"===t){var n=i.body.data,c=n.activityId;e=void 0===c?o.activityId:c,n.activityEnd||u.showToast("<div><img src="+a.successIcon+' style="width:14px;height:14px;margin-right:4px;line-height:19px"></img>助力成功</div>集满人数即可获'+o.curUserAmount+"元优惠券")}else{var d=h.getPropSafely("body.data",i,o.activityId);if(!d)return r(!1);e=d,o.activityId=e}return o.updateAc(e),s(i.body.data)}return o.setData({acInfoLoading:!1}),o.joinAcFail(i.body),o.joinAcLoading=!1,r(!1)})).catch((function(t){o.joinAcLoading=!1,o.reportError(t),o.setData({acInfoLoading:!1}),r(!1)}))}),i,t)}))}},clickBtn:function(){switch(this.data.btnStatus){case n.BTN_STATUS.VIEW_OTHER:this.gotoIpList();break;case n.BTN_STATUS.INIT_MINE:case n.BTN_STATUS.RE_INIT_MINE:this.gotoCouponGroup();break;case n.BTN_STATUS.VIEW_COUPON_LIST:this.gotoCouponList();break;case n.BTN_STATUS.USE_COUPON:this.useCoupon()}},goToShowDetail:function(t){t&&h.goto("/pages/show/detail/index?id="+t)},gotoCouponList:function(){this.data.isShowHintDialog&&this.closeHintDialog(),h.goto("/pages/playyard/my-activity/index")},gotoCouponGroup:function(){var t=this.data,i=t.groupInfo,e=void 0===i?{}:i,o=t.good,n=(void 0===o?{}:o).goodsId,a=e.groupId;h.goto("/pages/playyard/coupon/group?groupId="+a+"&goodsId="+n+"&cityId="+this.getCityId())},gotoIpList:function(){var t=h.getPropSafely("city.id",h.$location,1);h.set("curYbCityId",t),h.goto("/pages/show/mtentry/home")},gotoAcRule:function(){h.goto("/pages/playyard/activity-rules/index")},onShareAppMessage:function(){var t=this,i=new Promise((function(i,e){if(h.$user.token)if(t.hasActivity){var o=t.activityId;t.stats("b_movie_8vf30xgg_mc",{custom:t.data.bidCustom||{}}),(0,c.getShareInfo)(o,t.getCityId()).then((function(t){i(t)})).catch((function(t){e(!1)}))}else{var n=t.opts,a=n.goodsId,s=n.groupId;t.joinActivity("create",{goodsId:Number(a),groupId:Number(s)}).then((function(o){(0,c.getShareInfo)(o,t.getCityId()).then((function(t){i(t)})).catch((function(t){e(!1)}))})).catch((function(t){e(!1)}))}else e(!1),h.checkLogin({success:function(){t.initData()}})}));return{title:"@你，快来帮我点一下，领取优惠券",imageUrl:this.data.businessType===n.BUSINESS_TYPE_MAP.SHOW?a.shareImgs.showShareDefault:a.shareImgs.movieShareDefault,path:(0,c.getSharePath)(this.activityId),promise:i}},onPageScroll:function(t){if(t){var i=t.detail.scrollTop;this.initNavigation(i>50?"black":"white");var e=i>50?"领券一起玩":"";this.setData({navigationText:e,navBackground:i>50?"#fff":"transparent"})}},initNavigation:function(t){var i=40,e=void 0,o="0 0 24rpx 20rpx",n="0 72rpx 0 0";if("function"==typeof wx.getMenuButtonBoundingClientRect){var a=wx.getMenuButtonBoundingClientRect();a&&(a.top&&a.top,a.height&&(i=a.height/4*5),a.left&&(a.left,e=a.left))}var s=wx.getSystemInfoSync().windowWidth;if(e){var r=s-e+i+6+4;o="0 "+r+"px  24rpx "+(r-h.rpx2px(52))+"px",n="0"}var c={navigationTextStyle:"color: #000000; font-size: 34rpx; text-align: center; margin: "+o+"; padding: "+n,backImageStyle:"border-left-color: #000; border-bottom-color:#000"};this.hasActivity&&(c.beforeBackHooks=this.beforeBackHooks.bind(this)),this.setData(c)},setInitStatus:function(t){t&&this.setData({exception:{type:2}})},showSuccessModal:function(){var t=this,i=h.get("yb-success-ac")||{};i[this.activityId]||(i[this.activityId]=1,h.set("yb-success-ac",i),setTimeout((function(){t.setData({isShowSuccessModal:!0,isShowSuccessModalCoupon:!0})}),800))},hideSuccessModal:function(){this.data.isShowSuccessModal&&this.setData({isShowSuccessModal:!1})},getProjectList:function(t){var i=(h.$user||{}).token;return h.request().get("/lbentertainment/project/list.json").host("playyard").query({ipId:t,sellChannel:7}).header({"content-type":"application/json",token:i}).end().then((function(t){return t&&t.body}))},useCoupon:function(){var t=this;if(this.data.couponStatus==n.COUPONS_STATUS.NOT_ACCOUNT)return this.hideSuccessModal(),void this.updateAc(this.activityId).then((function(i){i.couponStatus===n.COUPONS_STATUS.NOT_ACCOUNT?u.showToast("优惠券正在路上啦，请稍后再试~"):t.selectProject()}));this.selectProject()},visitProject:function(){this.selectProject()},selectProject:function(){var t=this,i=this.data.ipInfo,e=void 0===i?{}:i,o=e.ipName,n=e.ipId;this.getProjectList(n).then((function(i){var e=i.data,n=void 0===e?[]:e;i.success?n&&n.length&&(1===n.length?(t.hideSuccessModal(),(0,c.gotoDetail)(t.ipType,n[0],t.cityId)):t.setData({projectList:n,ipName:o},t.showProjectModal)):(u.showToast(i.errMsg||"网络异常，请稍后重试"),t.reportError(new Error(i.errMsg)))}))},showProjectModal:function(){this.data.isShowSuccessModal&&this.hideSuccessModal(),this.selectComponent("#project-select-modal").showModal()},hideProjectModal:function(){this.selectComponent("#project-select-modal").hideModal()},clickListBuyTicket:function(t){var i=t.currentTarget.dataset.projectid,e=h.getPropSafely("currentTarget.dataset.redirecturl",t);(0,c.gotoDetail)(this.ipType,{projectId:i,redirectUrl:e},this.cityId),this.hideProjectModal()},showHintDialog:function(t){this.setData({isShowHintDialog:!0,dialogContent:t})},closeHintDialog:function(){this.setData({isShowHintDialog:!1})},getSubscribeStatus:function(t){var i=h.get("yb-subscribe")||{};return i&&i[t]?i[t]:0},beforeBackHooks:function(){var i=this;return t(regeneratorRuntime.mark((function t(){var e;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e=i.getSubscribeStatus(i.activityId),!(!i.isMaster&&i.activityId&&e<1)){t.next=4;break}return t.next=4,i.subscribeMessage(i.activityId);case 4:case 5:case"end":return t.stop()}}),t,i)})))()},subscribeMessage:function(i){var e=this;return t(regeneratorRuntime.mark((function t(){var o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.requestSubscribeMessage({tpls:["ACaE_SUK92iR1zaatZADEkdNPPmHS2wJ5o1FmPFnzac"],biz:"bargain",scene:i,isShowGuide:!1,isShowReOpenGuide:!1});case 2:(o=t.sent).success&&o.successTpls&&e.saveSubscribe();case 4:case"end":return t.stop()}}),t,e)})))()},saveSubscribe:function(){var t=h.get("yb-subscribe")||{},i=t&&t[this.activityId];t[this.activityId]=i?t[this.activityId]+1:1,h.set("yb-subscribe",t)},shareSubscribeMsg:function(){var t=this.getSubscribeStatus(this.activityId);this.isMaster&&this.activityId&&t<1&&this.subscribeMessage(this.activityId)}};h.MoviePage(S)}();
},{isPage:true,isComponent:true,currentFile:'pages/playyard/coupon/group.js'});require("pages/playyard/coupon/group.js");$gwx51_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_5 || [];
function gz$gwx51_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'initData'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([3,'my-activity'])
Z([[2,'==='],[[7],[3,'businessType']],[1,2]])
Z([3,'changeSwiper'])
Z([3,'coupon-list-swiper'])
Z([[7],[3,'activityStatus']])
Z([3,'height: calc(100vh - 176rpx)'])
Z([3,'status'])
Z([[7],[3,'ACTIVITY_STATUS_KEYS']])
Z([3,'index'])
Z([3,'onPullDownRefresh'])
Z([3,'viewReport'])
Z([3,'fetchCouponList'])
Z([3,'scroller-list scroll-view-stats'])
Z([1,true])
Z([[7],[3,'refresherTriggered']])
Z(z[17])
Z([[2,'>'],[[6],[[6],[[7],[3,'couponData']],[[7],[3,'status']]],[3,'length']],[1,0]])
Z([[6],[[7],[3,'couponData']],[[7],[3,'status']]])
Z([3,'activityId'])
Z([3,'gotoProject'])
Z(z[0])
Z([[7],[3,'item']])
Z([[2,'!'],[[7],[3,'couponLoading']]])
Z([[9],[[9],[[8],'projectList',[[7],[3,'projectList']]],[[8],'ipName',[[7],[3,'ipName']]]],[[8],'closeModalIcon',[[7],[3,'closeModalIcon']]]])
Z([3,'project-select'])
Z([[2,'==='],[[7],[3,'businessType']],[1,1]])
Z(z[13])
Z([3,'movieBottom'])
Z([3,'together'])
Z(z[17])
Z([[7],[3,'movieTriggered']])
Z(z[17])
Z([[7],[3,'activityList']])
Z(z[12])
Z([[2,'&&'],[[7],[3,'activityList']],[[6],[[7],[3,'activityList']],[3,'length']]])
Z([3,'toToMovieDetail'])
Z([3,'cinema-item scroll-view-stats'])
Z([[6],[[7],[3,'item']],[3,'activityId']])
Z([[6],[[6],[[7],[3,'item']],[3,'button']],[3,'isClick']])
Z([[6],[[7],[3,'item']],[3,'movieId']])
Z([[6],[[7],[3,'item']],[3,'activityOrderId']])
Z([[6],[[6],[[7],[3,'item']],[3,'button']],[3,'status']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'stid',[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'joinStatus']],[1,1]],[1,0],[1,1]]],[[8],'movie_id',[[6],[[7],[3,'item']],[3,'movieId']]]],[[8],'cinemaid',[[6],[[7],[3,'item']],[3,'cinemaId']]]],[[8],'status',[[6],[[7],[3,'button']],[3,'status']]]],[[8],'index',[[7],[3,'index']]]],[[8],'custom',[[9],[[9],[[8],'activity_id',[[7],[3,'activityId']]],[[8],'project_id',[[7],[3,'projectId']]]],[[8],'role',[[6],[[7],[3,'item']],[3,'joinStatus']]]]]])
Z([3,'b_movie_vg6xrm68_mv'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'joinStatus']],[1,1]],[[2,'==='],[[6],[[7],[3,'item']],[3,'joinStatus']],[1,2]]])
Z([[6],[[7],[3,'item']],[3,'hallName']])
Z([[2,'||'],[[2,'!'],[[7],[3,'activityList']]],[[2,'!'],[[6],[[7],[3,'activityList']],[3,'length']]]])
Z([[7],[3,'isShowShare']])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_5=true;
var x=['./pages/playyard/my-activity/index.wxml','../component/project-select/_index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_5_1()
var e8B=e_[x[0]].i
var b9B=e_[x[0]].j
_ai(e8B,x[1],e_,x[0],1,1)
var o0B=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,o0B)
var xAC=_n('view')
_rz(z,xAC,'class',4,e,s,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,5,e,s,gg)){oBC.wxVkey=1
var hEC=_mz(z,'swiper',['bindchange',6,'class',1,'current',2,'style',3],[],e,s,gg)
var oFC=_v()
_(hEC,oFC)
var cGC=function(lIC,oHC,aJC,gg){
var eLC=_mz(z,'scroll-view',['bindrefresherrefresh',13,'bindscroll',1,'bindscrolltolower',2,'class',3,'refresherEnabled',4,'refresherTriggered',5,'scrollY',6],[],lIC,oHC,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,20,lIC,oHC,gg)){bMC.wxVkey=1
var oNC=_v()
_(bMC,oNC)
var xOC=function(fQC,oPC,cRC,gg){
var oTC=_mz(z,'coupon-item',['bind:gotoProject',23,'bind:onTimesup',1,'couponInfo',2],[],fQC,oPC,gg)
_(cRC,oTC)
return cRC
}
oNC.wxXCkey=4
_2z(z,21,xOC,lIC,oHC,gg,oNC,'item','index','activityId')
}
else if(_oz(z,26,lIC,oHC,gg)){bMC.wxVkey=2
}
bMC.wxXCkey=1
bMC.wxXCkey=3
_(aJC,eLC)
return aJC
}
oFC.wxXCkey=4
_2z(z,11,cGC,e,s,gg,oFC,'status','index','index')
_(oBC,hEC)
var cUC=_v()
_(oBC,cUC)
var oVC=_oz(z,28,e,s,gg)
var lWC=_gd(x[0],oVC,e_,d_)
if(lWC){
var aXC=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
cUC.wxXCkey=3
lWC(aXC,aXC,cUC,gg)
gg.f=cur_globalf
}
else _w(oVC,x[0],1,2516)
}
var fCC=_v()
_(xAC,fCC)
if(_oz(z,29,e,s,gg)){fCC.wxVkey=1
var tYC=_mz(z,'scroll-view',['bindrefresherrefresh',30,'bindscrolltolower',1,'class',2,'refresherEnabled',3,'refresherTriggered',4,'scrollY',5],[],e,s,gg)
var b1C=_v()
_(tYC,b1C)
var o2C=function(o4C,x3C,f5C,gg){
var h7C=_v()
_(f5C,h7C)
if(_oz(z,38,o4C,x3C,gg)){h7C.wxVkey=1
var o8C=_mz(z,'view',['data-no_repeat_view',-1,'catchtap',39,'class',1,'data-activity',2,'data-click',3,'data-movie',4,'data-order',5,'data-status',6,'data-val_lab',7,'data-view_bid',8],[],o4C,x3C,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,48,o4C,x3C,gg)){c9C.wxVkey=1
}
var o0C=_v()
_(o8C,o0C)
if(_oz(z,49,o4C,x3C,gg)){o0C.wxVkey=1
}
c9C.wxXCkey=1
o0C.wxXCkey=1
_(h7C,o8C)
}
h7C.wxXCkey=1
return f5C
}
b1C.wxXCkey=2
_2z(z,36,o2C,e,s,gg,b1C,'item','index','index')
var eZC=_v()
_(tYC,eZC)
if(_oz(z,50,e,s,gg)){eZC.wxVkey=1
}
eZC.wxXCkey=1
_(fCC,tYC)
}
var cDC=_v()
_(xAC,cDC)
if(_oz(z,51,e,s,gg)){cDC.wxVkey=1
}
oBC.wxXCkey=1
oBC.wxXCkey=3
fCC.wxXCkey=1
cDC.wxXCkey=1
_(r,xAC)
_ic(x[2],e_,x[0],e,s,r,gg);
e8B.pop()
b9B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/my-activity/index.wxml'] = [$gwx51_XC_5, './pages/playyard/my-activity/index.wxml'];else __wxAppCode__['pages/playyard/my-activity/index.wxml'] = $gwx51_XC_5( './pages/playyard/my-activity/index.wxml' );
	;__wxRoute = "pages/playyard/my-activity/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/playyard/my-activity/index.js";define("pages/playyard/my-activity/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function e(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}var i,a=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},o=t(require("../../../scripts/utils")),r=require("../coupon/_images"),s=require("../script/_index"),n=require("../script/_utils"),c=require("../constant/_images"),u=require("../constant/_index"),d=t(require("../../../scripts/config")),h=getApp();h.MoviePage({val_cid:"c_movie_lsep96e0",data:{exception:{type:0},businessType:2,activityStatus:u.ACTIVITY_STATUS.TOTAL,couponCount:{},couponData:(i={},e(i,u.ACTIVITY_STATUS.TOTAL,[]),e(i,u.ACTIVITY_STATUS.SUCCESS,[]),e(i,u.ACTIVITY_STATUS.ONGOING,[]),e(i,u.ACTIVITY_STATUS.FAILED,[]),i),ACTIVITY_STATUS:u.ACTIVITY_STATUS,ACTIVITY_STATUS_KEYS:Object.values(u.ACTIVITY_STATUS),emptyIcon:h.img(c.emptyIcon,272,184),refresherTriggered:!1,closeModalIcon:h.img(c.closeModalIcon),ipName:"",projectList:[],couponLoading:!0,couponPaging:{offset:0,limit:12,hasMore:!0},activityList:[],isShowShare:!1,moviePaging:{},movieTriggered:!1},onLoad:function(t){wx.hideShareMenu();var e=t.businessType,i=t.activityStatus;this.options.custom={business_type:e},this.setData({businessType:e?parseInt(e):this.data.businessType,activityStatus:i?parseInt(i):this.data.activityStatus},this.initData)},onUnload:function(){this.timer&&clearInterval(this.timer)},onShow:function(){this.data.businessType===u.BUSINESS_TYPES.SHOW?this.initData():this.getMyActivityList("refresh")},initData:function(){var t=this;h.checkLogin((function(){var e=t.data.businessType;t.setData({exception:{type:0}}),e===u.BUSINESS_TYPES.MOVIE?t.getMyActivityList("init"):(t.loading(!0),t.setData({couponLoading:!0,couponPaging:{offset:0,limit:12,hasMore:!0}},t.fetchCouponList))}))},tabClick:function(t){var e=this,i=(t.currentTarget.dataset||{}).index;1===Number(i)?this.getMyActivityList("refresh"):(this.loading(!0),this.setData({couponLoading:!0,couponPaging:{offset:0,limit:12,hasMore:!0}},this.fetchCouponList)),this.setData({businessType:Number(i)},(function(){e.stats("b_movie_ekzsigt6_mc",{biz_id:e.data.businessType}),e.viewReport()}))},changeSwiper:function(t){var e=t.detail,i=e.current;"touch"===e.source&&this.setData({couponLoading:!0,activityStatus:i,couponPaging:{offset:0,limit:12,hasMore:!0}},this.fetchCouponList)},switchStatusTab:function(t){var e=t.currentTarget.dataset.status;this.setData({couponLoading:!0,activityStatus:e,couponPaging:{offset:0,limit:12,hasMore:!0}},this.fetchCouponList)},onShareAppMessage:function(t){var e=t.target.dataset,i=e.activityid,a=e.businesstype,o=e.cityid;if("movie"===e.tab){console.log(this.curShareData);var s=this.curShareData||{},c=s.activityId,h=s.movieId,g=s.activityOrderId,v="https://"+u.I_LINK[d.default.getEnv()]+"/asgard/booking/activity-detail?activityId="+c+"&movieId="+h;return this.handleShareCard(),{title:"一起看电影",imageUrl:"https://obj.pipi.cn/festatic/common/image/d38f1d4fd1cf37962ce83a5fbb3bf561.png",path:"pages/webview/webview?url="+encodeURIComponent(v),promise:(0,n.getMovieShareInfo)(h,c,g)}}return{title:"@你，快来帮我点一下，领取优惠券",imageUrl:a===u.BUSINESS_TYPES.SHOW?r.shareImgs.showShareDefault:r.shareImgs.movieShareDefault,path:(0,n.getSharePath)(i,o),promise:(0,n.getShareInfo)(i,o)}},onPullDownRefresh:function(){var t=this,e=this.data.businessType;1===e?this.setData({movieTriggered:!0},(function(){t.getMyActivityList("init")})):2===e&&this.setData({couponLoading:!0,refresherTriggered:!0,couponPaging:{offset:0,limit:12,hasMore:!0}},this.fetchCouponList)},fetchCouponList:function(){var t=this,e=this.data.couponPaging,i=e.offset,r=e.limit;if(e.hasMore){var n=this.data,c=n.businessType,u=n.activityStatus,d=n.couponData;(0,s.fetchMyActivity)(c,u,i,r).then((function(e){if(!e||!e.success)throw new Error("获取我的活动列表数据错误",e);var r=e.paging,s=void 0===r?{}:r,n=e.data,c=n.count,g=n.list.map((function(t){var e=t.couponExpireTime,i=t.avatarList,r=t.groupNum,s=t.couponAmount,n=s?s/100:0;return a({},t,{couponValueYuan:n,couponValueLen:n.toString().length,emptyCount:r-i.length,avatarList:i.map((function(t){return h.img(t,{w:44,h:44,l:0})})),expireTimeDesc:e?"使用有效期至"+o.default.formatDate(1e3*e,"yyyy.MM.dd"):""})}));d[u]=0===i?g:d[u].concat(g),t.setData({couponCount:c,couponData:d,couponPaging:a({},s,{offset:s.offset+s.limit})},t.viewReport),t.loading(!1),t.setData({couponLoading:!1,refresherTriggered:!1})})).catch((function(e){t.loading(!1),t.reportError(e),t.setInitStatus(e),t.setData({couponLoading:!1,refresherTriggered:!1})}))}},gotoProject:function(t){var e=this,i=t.detail,a=i.ipId,o=i.ipName,r=i.ipType;(0,s.getProjectList)(a).then((function(t){if(!t||!t.data)throw new Error("获取项目列表失败");var i=t.data;1===i.length?(0,n.gotoDetail)(r,i[0]):e.setData({projectList:i,ipName:o},e.showProjectModal)})).catch((function(t){e.reportError(t)}))},clickListBuyTicket:function(t){var e=t.currentTarget.dataset.projectid;e&&h.goto("/pages/show/detail/index?id="+e)},showProjectModal:function(){this.selectComponent("#project-select-modal").showModal()},hideProjectModal:function(){this.selectComponent("#project-select-modal").hideModal()},setInitStatus:function(t){t&&this.setData({exception:{type:2}})},doNothing:function(){},getMyActivityList:function(t){var e=this,i=this.data,a=i.moviePaging,o=void 0===a?{}:a,r=i.activityList,c=void 0===r?[]:r,u=o.offset,d=void 0===u?0:u,h=o.limit,g=void 0===h?10:h,v="init"===t||"refresh"===t?0:d+g,p="refresh"===t?d+g:g;(0,s.getMyActivityList)(v,p).then((function(i){var a=i||{},o=a.data,r=a.paging;e.setData({moviePaging:r,movieTriggered:!1}),o=(0,n.formatMineList)(o);var s="init"===t||"refresh"===t?o:c.concat(o);e.setData({activityList:s},(function(){e.refreshTime()}))})).catch((function(t){e.setData({movieTriggered:!1}),e.reportError(t)}))},refreshTime:function(){var t=this;this.timer&&(clearInterval(this.timer),this.timer=null);var e=this.data.activityList;this.timer=setInterval((function(){var i=(0,n.refreshList)(e);i&&i.length?t.setData({activityList:i}):(clearInterval(t.timer),t.timer=null)}),1e3)},handleBtn:function(t){var e=t.currentTarget.dataset||{},i=e.type,a=e.click,o=e.stid,r=e.cinema,s=e.index,n=e.activity,c=e.project,g=e.movie,v=e.order,p=e.dorder,f=e.ticket,l=e.name,I=e.img;if(a)switch(this.stats("b_movie_hnakc25z_mc",{stid:o,movie_id:g,cinemaid:r,status:i,index:s,custom:{activity_id:n,project_id:c}}),i){case u.ACTIVITY_BTN.JOIN_NOW.value:h.checkLogin({success:function(){h.goto("https://"+u.I_LINK[d.default.getEnv()]+"/asgard/booking/activity-detail?activityId="+n+"&movieId="+g+"&activityOrderId="+v)}});break;case u.ACTIVITY_BTN.ONLINE_SEAT.value:h.goto("https://"+u.CANARY_LINK[d.default.getEnv()]+"/mtrade/cinema/seat/baochang?activityId="+n+"&dealOrderId="+p+"&token="+h.$user.token+"&from=wxapp");break;case u.ACTIVITY_BTN.PAY_ONCE.value:h.goto("https://"+u.I_LINK[d.default.getEnv()]+"/asgard/booking/activity-detail?activityId="+n+"&movieId="+g+"&activityOrderId="+v+"&from=isPay");break;case u.ACTIVITY_BTN.INVITE_FRIENDS.value:this.handleShareCard("",!0),this.curShareData={activityId:n,movieName:l,movieImg:I,movieId:g,activityOrderId:v};break;case u.ACTIVITY_BTN.PICK_TICKET.value:h.goto("/pages/order/order?orderId="+f+"&cinemaId="+r);break;case u.ACTIVITY_BTN.WRITE_REVIEW.value:h.goto("/pages/reviewsub/review?movieId="+g);break;case u.ACTIVITY_BTN.EDIT_REVIEW.value:h.goto("/pages/reviewsub/review?movieId="+g)}},handleShareCard:function(t){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.setData({isShowShare:e})},goToSharePic:function(){var t=(this.curShareData||{}).activityId;this.handleShareCard(),h.goto("/pages/playyard/my-activity/share?activityId="+t)},shareFriend:function(){},movieBottom:function(){(this.data.moviePaging||{}).hasMore&&this.getMyActivityList()},toToMovieDetail:function(t){var e=t.currentTarget.dataset||{},i=e.activity,a=e.movie,o=e.order,r=1===e.status?"isPay":"";h.goto("https://"+u.I_LINK[d.default.getEnv()]+"/asgard/booking/activity-detail?activityId="+i+"&movieId="+a+"&activityOrderId="+o+"&from="+r)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/playyard/my-activity/index.js'});require("pages/playyard/my-activity/index.js");$gwx51_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_6 || [];
function gz$gwx51_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dialog-sign'])
Z([3,'dialogEnsure'])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_6=true;
var x=['./pages/playyard/my-activity/share.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_6_1()
var aBD=e_[x[0]].j
var tCD=_mz(z,'dialog',['customClass',0,'id',1],[],e,s,gg)
_(r,tCD)
_ic(x[1],e_,x[0],e,s,r,gg);
aBD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/my-activity/share.wxml'] = [$gwx51_XC_6, './pages/playyard/my-activity/share.wxml'];else __wxAppCode__['pages/playyard/my-activity/share.wxml'] = $gwx51_XC_6( './pages/playyard/my-activity/share.wxml' );
	;__wxRoute = "pages/playyard/my-activity/share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/playyard/my-activity/share.js";define("pages/playyard/my-activity/share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,i){return function n(a,r){try{var o=t[a](r),d=o.value}catch(e){return void i(e)}if(!o.done)return Promise.resolve(d).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(d)}("next")}))}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&(e[n]=i[n])}return e},i=require("./scripts/_common").getTextWidth,n=require("../script/_index"),a=n.getShareInfo,r=n.getShareQr,o=require("../script/_utils").formatWish,d=getApp(),c={activityKey:"0EgaLNhPFBB3WEP9kJUPuX31PQ9XESmp",activityId:"6529857E588287C2BF546966CBA6A77E"};d.MoviePage({val_cid:"",data:{},onLoad:function(e){wx.hideShareMenu(),this.options=e,this.setData(t({},e)),this.initData()},getShareQr:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var i;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r();case 2:return i=e.sent,e.abrupt("return",i);case 4:case"end":return e.stop()}}),e,t)})))()},initData:function(){var i,n=this;wx.showLoading({title:"分享图生成中",mask:!0}),a(this.options.activityId).then((i=e(regeneratorRuntime.mark((function e(i){var a,o,d,c,g,s,l;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=i.success,o=i.data,d=o.activityInfo,c=void 0===d?{}:d,g=o.movieInfo,s=void 0===g?{}:g,e.next=4,r(c.activityId,c.activityOrderId||"",s.movieId);case 4:l=e.sent,a?n.setData(t({},o),(function(){n.generate2Image(l.data)})):(wx.hideLoading(),n.toast("分享图生成失败"));case 6:case"end":return e.stop()}}),e,n)}))),function(e){return i.apply(this,arguments)}))},generate2Image:function(t){var i=this;return e(regeneratorRuntime.mark((function e(){var n,a;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=i.getShareConfig(t),e.next=3,d.generateImage(n);case 3:a=e.sent,i.downloadImg(a);case 5:case"end":return e.stop()}}),e,i)})))()},getShareConfig:function(e){var n=this.data,a=n.activityInfo,r=void 0===a?{}:a,d=n.movieInfo,g=void 0===d?{}:d,s=n.userInfo,l=void 0===s?{}:s,x=g.imgUrl,u=g.name,h=g.score,p=g.wishNum,f=g.isScore,m=r.cinemaName,y=r.hallName,F=r.address,w=r.surplusNum,S=r.statusContent,v=r.activityWeek,z=r.activityTime,I=l.nickName,P=l.avatarUrl,C=z&&z.split(" ")||[],T="",b="";C&&C.length>=1&&(T=C[0],b=C[1]);var B=Math.ceil(2*i(b,"21px PingFangSC-Medium")),M=Number(h).toFixed(1),R={width:750,height:1638,timeout:2e4,imgArr:[{drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/99f3ef958a01f3f305e5c8e3cd7b3dd7.png",x:0,y:0,width:750,height:910,zIndex:1},{drawType:"image",url:P,x:332,y:40,width:78,height:78,zIndex:2,borderRadius:39},{drawType:"image",url:x,x:30,y:272,width:690,height:946,zIndex:5},{drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/e03e25d3511fc2caa84324777a37b941.png",x:30,y:1418,width:690,height:40,zIndex:5},{drawType:"image",url:e,x:566.4,y:1464.4,width:123,height:123,zIndex:21},{drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/d6d89d34adafa5c1aaad123de8bfd2a1.png",x:611.4,y:1509.6,width:40,height:40,zIndex:22},{drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/8cb034ba725966ff84ae3ca840297d1d.png",x:30,y:1192,width:690,height:44,zIndex:23}],textArr:[{drawType:"text",x:371,y:132,zIndex:3,color:"#1D0826",text:I||"",fontSize:30,fontFamily:"PingFangSC-Regular",textBaseline:"top",textAlign:"center",id:3,lineHeight:42,containerWidth:690,row:1},{drawType:"text",x:178,y:182,zIndex:4,color:"#1D0826",text:"邀请你一起组团看电影",fontSize:40,fontFamily:"PingFangSC-Semibold",id:4,lineHeight:56,fontWeight:600,textBaseline:"top",containerWidth:690,row:1},{drawType:"text",x:62,y:1264,zIndex:8,color:"#FFFFFF",text:T,fontSize:26,fontFamily:"PingFangSC-Medium",id:8,lineHeight:36,textBaseline:"top"},{drawType:"text",x:114,y:1310,zIndex:9,color:"#FFFFFF",text:b,fontSize:41.5,fontFamily:"PingFangSC-Medium",textBaseline:"top",textAlign:"center",id:9,lineHeight:58},{drawType:"text",x:312,y:1264,zIndex:10,color:"#FFFFFF",text:m+" "+y,fontSize:26,fontFamily:"PingFangSC-Medium",textBaseline:"top",id:10,lineHeight:36,containerWidth:376,row:1},{drawType:"text",x:312,y:1308,zIndex:12,color:"rgba(255,255,255,0.7)",text:F,fontSize:24,fontFamily:"PingFangSC-Regular",textBaseline:"top",id:12,lineHeight:34,containerWidth:376,row:2},{drawType:"text",x:B+90,y:1318,zIndex:14,color:"#FFFFFF",text:v||"",fontSize:20,fontFamily:"PingFangSC-Medium",textBaseline:"top",id:14},{drawType:"text",x:62,y:1538,zIndex:19,color:"#1D0826",text:"快来扫码一起看电影吧",fontSize:26,fontFamily:"PingFangSC-Medium",textBaseline:"top",fontWeight:500,id:19}],rectArr:[{drawType:"rect",x:0,y:0,width:750,height:1638,zIndex:0,id:0,backgroundColor:"#ffffff"},{drawType:"rect",x:30,y:1218,width:690,height:200,zIndex:7,id:7,backgroundColor:"#000000"},{drawType:"rect",x:B+83,y:1310,width:54,height:36,zIndex:13,id:13,backgroundColor:"transparent",borderColor:"rgba(255,255,255,0.4)",borderRadius:9,borderWidth:2},{drawType:"rect",x:560,y:1458,width:136,height:136,zIndex:20,id:20,backgroundColor:"transparent",borderColor:"#E8E8E8",borderWidth:2},{drawType:"rect",x:30,y:1024.2,height:196.4,width:690,zIndex:22,id:22,gradient:{type:"linear",options:{colorArr:[{position:0,color:"rgba(0,0,0,0)"},{position:1,color:"rgba(0,0,0,1)"}],startX:375,startY:1024.2,endX:375,endY:1220.6}}}]};if(S.includes("%d人")){var A,W=S.split("%d人"),D=Math.ceil(2*i(w,"19px MaoYanHeiTi-DemiBold")),k=Math.ceil(2*i(W[0],"13px PingFangSC-Medium")),H=W[1]||"",E=[{drawType:"text",x:62,y:1486,zIndex:15,color:"#1D0826",text:W[0],fontSize:26,fontFamily:"PingFangSC-Medium",textBaseline:"top",id:15,fontWeight:500},{drawType:"text",x:62+k+5,y:1480,zIndex:16,color:"#FF2244",text:w,fontSize:38,fontFamily:"MaoYanHeiTi-DemiBold",textBaseline:"top",id:16},{drawType:"text",x:62+k+D+10,y:1486,zIndex:17,color:"#FF2244",text:"人",fontSize:26,fontFamily:"PingFangSC-Medium",textBaseline:"top",id:17},{drawType:"text",x:62+k+10+D+31,y:1486,zIndex:18,color:"#1D0826",text:H,fontSize:26,fontFamily:"PingFangSC-Medium",textBaseline:"top",fontWeight:500,id:18}];(A=R.textArr).push.apply(A,E)}else R.textArr.push({drawType:"text",x:62,y:1486,zIndex:15,color:"#1D0826",text:S,fontSize:26,fontFamily:"PingFangSC-Medium",textBaseline:"top",id:15,fontWeight:500,lineHeight:40,containerWidth:436,row:1});if(f){var L,N=Math.ceil(2*i(M,"19px PingFangSC-Regular")),j=616-(Math.ceil(2*i("分","13px PingFangSC-Regular"))+N+10),O=Math.ceil(2*i(u,"19px PingFangSC-Semibold")),U=O>j?j+72:O+72,X=[{drawType:"text",x:62,y:1134,zIndex:24,color:"#FFFFFF",text:u,fontSize:38,fontFamily:"PingFangSC-Semibold",textBaseline:"top",fontWeight:600,id:24,lineHeight:40,containerWidth:j,row:1},{drawType:"text",x:U,y:1138,zIndex:25,color:"#FAAF00",text:M,fontSize:38,fontFamily:"PingFangSC-Regular",textBaseline:"top",id:25},{drawType:"text",x:U+N+10,y:1146,zIndex:26,color:"#FAAF00",text:"分",fontSize:26,fontFamily:"PingFangSC-Regular",textBaseline:"top",fontWeight:500,id:26}];(L=R.textArr).push.apply(L,X)}else{var Y;p=o(p);var _=Math.ceil(2*i(p,"23px PingFangSC-Regular")),q=616-(Math.ceil(2*i("人想看","13px PingFangSC-Regular"))+_+10),Q=Math.ceil(2*i(u,"19px PingFangSC-Semibold")),J=Q>q?q+72:Q+72,K=[{drawType:"text",x:62,y:1134,zIndex:24,color:"#FFFFFF",text:u,fontSize:38,fontFamily:"PingFangSC-Semibold",textBaseline:"top",fontWeight:600,id:24,lineHeight:40,containerWidth:q,row:1},{drawType:"text",x:J,y:1138,zIndex:25,color:"#FAAF00",text:p,fontSize:38,fontFamily:"PingFangSC-Regular",textBaseline:"top",id:25},{drawType:"text",x:J+_+10,y:1146,zIndex:26,color:"#FAAF00",text:"人想看",fontSize:26,fontFamily:"PingFangSC-Regular",textBaseline:"top",fontWeight:500,id:26}];(Y=R.textArr).push.apply(Y,K)}return t({},c,{drawData:R})},downloadImg:function(t){var i=this;return e(regeneratorRuntime.mark((function e(){var n;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.downloadPromise(t);case 2:n=e.sent,wx.hideLoading(),i.setData({shareUrl:t,localImg:n});case 5:case"end":return e.stop()}}),e,i)})))()},downloadPromise:function(e){return new Promise((function(t,i){/^((http|wxfile):\/\/tmp)/.test(e)?t(e):wx.downloadFile({url:e.replace(/^(http:\/\/)/,"https://"),success:function(e){t(e.tempFilePath)},fail:function(e){i(e)}})}))},saveShareImg:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var i;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.data.localImg){e.next=3;break}return e.abrupt("return");case 3:wx.showLoading({title:"正在保存图片"}),wx.authorize({scope:"scope.writePhotosAlbum",success:function(){d.saveImageToPhotosAlbum({filePath:i,reportParams:t.getReportShareParams(),success:function(e){wx.hideLoading(),t.toast("已保存至相册")},fail:function(e){wx.hideLoading(),t.toast("保存失败，请重试")}})},fail:function(e){t.showSettingDialog(),wx.hideLoading()}});case 5:case"end":return e.stop()}}),e,t)})))()},getReportShareParams:function(){return this.options},showSettingDialog:function(){var e=this;this.ensureDialog||(this.ensureDialog=this.selectComponent("#dialogEnsure")),this.ensureDialog.show({titleText:"开启相册权限即可完成图片保存",buttons:[{text:"取消",secondary:!0,clickFunc:function(){e.ensureDialog.hide()}},{text:"去开启",openType:"openSetting",clickFunc:function(){e.ensureDialog.hide()}}]})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/playyard/my-activity/share.js'});require("pages/playyard/my-activity/share.js");$gwx51_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_7 || [];
function gz$gwx51_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_7=true;
var x=['./pages/playyard/pay/wxpay.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_7_1()
var bED=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
bED.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/pay/wxpay.wxml'] = [$gwx51_XC_7, './pages/playyard/pay/wxpay.wxml'];else __wxAppCode__['pages/playyard/pay/wxpay.wxml'] = $gwx51_XC_7( './pages/playyard/pay/wxpay.wxml' );
	;__wxRoute = "pages/playyard/pay/wxpay";__wxRouteBegin = true;__wxAppCurrentFile__="pages/playyard/pay/wxpay.js";define("pages/playyard/pay/wxpay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&(t[n]=i[n])}return t},e=getApp();e.MoviePage({data:{url:""},onLoad:function(t){this.options=t,this.initApp()},initApp:function(){this.checkOptions()&&this.requestPay()},checkOptions:function(){var t=!0;return this.options.url||(wx.showToast({title:"缺少支付参数 url",icon:"none"}),t=!1),t},requestPay:function(){var i=this,n=this.options,s=n.url,r=n.orderId;e.wx2promiseify(wx.requestPayment,t({},JSON.parse(s))).then((function(){i.paySuccess(r)})).catch((function(t){/cancel$/.test(t.errMsg)&&void 0!==r?wx.redirectTo({url:"/pages/playyard/my-activity/index?businessType=1"}):(wx.showToast({title:"支付失败:"+t.errMsg,icon:"none"}),setTimeout((function(){wx.redirectTo({url:"/pages/playyard/my-activity/index?businessType=1"})}),1500))}))},paySuccess:function(){var t=this.options.successRedirectUrl;t&&this.jumpurl(t)},jumpurl:function(t){var e;e=/^(http?:\/\/|https?:\/\/)/.test(t)?"/pages/webview/webview?url="+encodeURIComponent(t):t,wx.redirectTo({url:e})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/playyard/pay/wxpay.js'});require("pages/playyard/pay/wxpay.js");$gwx51_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_8 || [];
function gz$gwx51_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'border-color: #000'])
Z([[7],[3,'customStyle']])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'dialog-sign'])
Z([3,'dialogEnsure'])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_8=true;
var x=['./pages/playyard/share/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_8_1()
var xGD=e_[x[0]].j
var fID=_mz(z,'custom-navigation',['showBackImage',-1,'backImageStyle',0,'customStyle',1],[],e,s,gg)
_(r,fID)
var oHD=_v()
_(r,oHD)
if(_oz(z,2,e,s,gg)){oHD.wxVkey=1
}
var cJD=_mz(z,'dialog',['customClass',3,'id',1],[],e,s,gg)
_(r,cJD)
_ic(x[1],e_,x[0],e,s,r,gg);
oHD.wxXCkey=1
xGD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/share/index.wxml'] = [$gwx51_XC_8, './pages/playyard/share/index.wxml'];else __wxAppCode__['pages/playyard/share/index.wxml'] = $gwx51_XC_8( './pages/playyard/share/index.wxml' );
	;__wxRoute = "pages/playyard/share/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/playyard/share/index.js";define("pages/playyard/share/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}return Array.from(e)}function t(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(a,i){try{var o=t[a](i),c=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(c).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(c)}("next")}))}}var r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},n=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],n=!0,a=!1,i=void 0;try{for(var o,c=e[Symbol.iterator]();!(n=(o=c.next()).done)&&(r.push(o.value),!t||r.length!==t);n=!0);}catch(e){a=!0,i=e}finally{try{!n&&c.return&&c.return()}finally{if(a)throw i}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},a=require("../constant/_images"),i=require("./_common"),o=require("../script/_dating-hall"),c=require("../../../scripts/shorturl").long2short,s=getApp(),u=0,m={drawType:"text",textAlign:"left",textBaseline:"top"};s.MoviePage({data:{loading:!0,teamDetail:{},timeIcon:s.img("//obj.pipi.cn/festatic/common/media/1660384188437-share-time.png",28,28),locationIcon:s.img("//obj.pipi.cn/festatic/common/media/1660384192195-share-location.png",28,28),customStyle:"background:url("+s.img("//obj.pipi.cn/festatic/common/media/1660549034125-sp-header.png",750)+") no-repeat bottom;background-size: cover;"},onLoad:function(e){var t=this;this.options=e;var r=e.cityId;Promise.all([this.getTeamDetail(),(0,o.fetchInitiatorInfo)()]).then((function(e){var i=n(e,2),o=i[0],c=i[1]||{},u=c.avatar,m=void 0===u?a.defaultAvatar:u,g=c.nickname;if(g||(g=s.getPropSafely("$user.nickName",s,"")||s.getPropSafely("$user.wxUserInfo.userInfo.nickName",s,"")||"猫眼用户"),!o)throw new Error("获取分享信息失败");t.cityId=r||s.getPropSafely("city.id",s.$location);var h=t.handleTeamDetail(o);t.setData({teamDetail:h,userInfo:{avatar:s.img(m,{w:80,h:80,c:1,e:1}),nickname:g}},(function(){t.getRockImg()}))})).catch((function(e){t.reportError({message:"实景玩乐分享 - 获取信息详情失败",err:e}),t.toast("网络异常，请稍后重试"),setTimeout((function(){wx.navigateBack()}),2e3)}))},getRockImg:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var r,n,a,i,o,m;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({title:"正在生成图片",mask:!0}),r=e.data.teamDetail,a=(n=void 0===r?{}:r).teamId,u=0,i=s.$user&&s.$user.userId||"",o="pytype=userShare&inviteUserId="+i+"&teamId="+a,t.next=8,c(o).then((function(e){return e})).catch((function(t){e.reportError({message:"实景玩乐 参数转换失败 "+t.message,err:t})}));case 8:m=t.sent,s.request().get("https://wx.maoyan.com/maoyansh/myshow/ajax/wxapp/qrcode").query({width:120,page:"pages/show/mtentry/home",scene:"cityId="+e.cityId+"&ybs="+m,appId:s.appId}).end().then((function(e){return e.body.data})).then((function(t){return e.generateImage(n,t)})).then((function(t){if(!t)throw new Error("绘制失败");wx.hideLoading(),e.setData({showPageDom:!0,shareImageUrl:t,loading:!1}),e.downloadPromise(t)})).catch((function(t){wx.hideLoading(),e.toast("生成图片失败！请稍后重试！"),setTimeout((function(){wx.navigateBack()}),2e3),e.reportError({message:"playyard 分享图生成失败",err:t})}));case 10:case"end":return t.stop()}}),t,e)})))()},getTeamDetail:function(){var e=(s.$user||{}).token;return s.request().get("/lbentertainment/team/detail.json").host("playyard").query({teamId:this.options.teamId}).header({"content-type":"application/json",token:e}).end().then((function(e){return e.body.data}))},handleTeamDetail:function(e){var t=e.ipPoster;return e.ipPoster=s.img(t,{w:500,h:670,l:0}),e},wxSaveImg:function(){var e=this;wx.authorize({scope:"scope.writePhotosAlbum",success:function(){s.saveImageToPhotosAlbum({filePath:e.saveImg,reportParams:{shareType:6},success:function(t){wx.hideLoading(),e.toast("已保存到你的相册，快去分享吧！"),setTimeout((function(){wx.navigateBack()}),2e3)},fail:function(e){wx.hideLoading()}})},fail:function(t){e.showSettingDialog(),wx.hideLoading()}})},onunload:function(){clearInterval(this.interTimer),this.interTimer=null},saveImage:function(){var e=this;wx.showLoading({title:"正在保存图片...",mask:!0}),this.num=1,this.saveImg?this.wxSaveImg():this.interTimer=setInterval((function(){e.saveImg?(e.wxSaveImg(),clearInterval(e.interTimer),e.interTimer=null):(e.num+=1,e.num>4&&(clearInterval(e.interTimer),e.interTimer=null,e.toast("保存图片失败")))}),1e3)},showSettingDialog:function(){var e=this;this.ensureDialog||(this.ensureDialog=this.selectComponent("#dialogEnsure")),this.ensureDialog.show({titleText:"是否前往进行授权？",buttons:[{text:"取消",secondary:!0,clickFunc:function(){e.ensureDialog.hide()}},{text:"去授权",openType:"openSetting",clickFunc:function(){e.ensureDialog.hide()}}]})},generateImage:function(r,n){var a=this,i=this.createUserInfoArr(),o=i.avatarImgObj,c=i.userInfoTextArr,u=this.createIpInfoArr(r),m=u.ipNameTextObj,g=u.ipPosterImgObj,h=this.createTeamInfoArr(r).teamInfoTextArr,l=this.createQRCodeArr(n),d=l.qrCodeImgArr,f=l.qrCodeCircleArr,p={activityId:"803C73CDAB2C8F16CA48F06FA3E59AF8",activityKey:"N8aeQYfsP9Xp0zFptdArms+MePdruya3",drawData:{width:750,height:1624,imgArr:[this.createBgImage()].concat(e(d),[o,g]),rectArr:[],avatarArr:[],circleArr:[].concat(e(f)),textArr:[].concat(e(c),e(h),[m]),lineArr:[],shapeArr:[]}};return s.request().post("/generateImage").header({"content-type":"application/json"}).proxyhost("rock").send(p).end().then((function(e){return e.body})).then(function(){var e=t(regeneratorRuntime.mark((function e(t){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.success){e.next=2;break}return e.abrupt("return",t.data);case 2:return e.abrupt("return","");case 3:case"end":return e.stop()}}),e,a)})));return function(t){return e.apply(this,arguments)}}())},createBgImage:function(){return{drawType:"image",x:0,y:0,zIndex:1,height:1624,width:750,url:s.img("https://obj.pipi.cn/festatic/common/media/1662019799762-bg-card.png",{w:750,h:1624,c:0})}},createUserInfoArr:function(){var e=this.data.userInfo||{},t=e.avatar,n=e.nickname;/^http/.test(t)||(t="https:"+t);var a={drawType:"image",x:126,y:u+336,zIndex:3,height:80,width:80,borderRadius:40,url:t},i=r({},m,{zIndex:3,color:"#1D0725"}),o=[r({},i,{text:n,x:226,y:u+345,fontFamily:"PingFangSC-Medium",fontSize:30,fontWeight:500}),r({},i,{text:"邀请你一起玩",x:226,y:u+384,fontFamily:"PingFangSC-Regular",fontSize:24,fontWeight:400,color:"rgba(29,7,37, .7)"})];return u+=470,{avatarImgObj:a,userInfoTextArr:o}},createIpInfoArr:function(e){var t=e.ipPoster,n=e.ipName,a={drawType:"image",x:126,y:u,zIndex:3,width:504,height:670,borderRadius:12,url:t};u+=700;var o=(0,i.getContentTextList)(n,250,16),c=o.length>1?o[0].slice(0,-1)+"...":o[0],s=r({},m,{zIndex:3,opacity:.9,fontFamily:"PingFangSC-Medium",fontSize:32,color:"rgba(29,7,37,0.9)",text:c,x:136,y:u,fontWeight:500});return u+=65,{ipPosterImgObj:a,ipNameTextObj:s}},createTeamInfoArr:function(e){var t=e.activityTime,n=e.activityPlace,a=r({},m,{fontWeight:400,opacity:.8,fontFamily:"PingFangSC-Regular",fontSize:26,color:"rgba(71,36,83,0.8)",drawType:"text",zIndex:3,x:180}),o=(0,i.getContentTextList)(n,225,13),c=o.length>1?o[0].slice(0,-1)+"...":o[0],s=[r({},a,{text:t,y:u}),r({},a,{text:c,y:u+46})];return u+=100,{teamInfoTextArr:s}},createQRCodeArr:function(e){var t=[{drawType:"image",x:498,y:u,zIndex:4,height:126,width:126,url:e,borderRadius:64}],r=[{drawType:"circle",x:560,y:u+62,zIndex:3,backgroundColor:"#fff",radius:72}];return u+=168,{qrCodeImgArr:t,qrCodeCircleArr:r}},downloadPromise:function(e){var t=this;return new Promise((function(r,n){/^((http|wxfile):\/\/tmp)/.test(e)?r(e):wx.downloadFile({url:e.replace(/^(http:\/\/)/,"https://"),success:function(e){t.saveImg=e.tempFilePath,r(e.tempFilePath)},fail:function(e){n(e)}})}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/playyard/share/index.js'});require("pages/playyard/share/index.js");