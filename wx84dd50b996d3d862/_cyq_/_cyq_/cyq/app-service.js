var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['cyq/component/business/activity-item/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/component/business/none-data/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/lib/ui/icon/index.json'] = {"component":true,"usingComponents":{"van-info":"../info/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/lib/ui/info/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/lib/ui/loading/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/lib/ui/overlay/index.json'] = {"component":true,"usingComponents":{"van-transition":"../transition/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/lib/ui/popup/index.json'] = {"component":true,"usingComponents":{"van-icon":"../icon/index","van-overlay":"../overlay/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/lib/ui/share/index/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/lib/ui/share/poster/index.json'] = {"component":true,"usingComponents":{"we-canvas":"../index/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/lib/ui/toast/index.json'] = {"component":true,"usingComponents":{"van-icon":"../icon/index","van-loading":"../loading/index","van-overlay":"../overlay/index","van-transition":"../transition/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/lib/ui/transition/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/view/activity/apply/apply.json'] = {"usingComponents":{"van-toast":"/cyq/lib/ui/toast/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/view/activity/detail/detail.json'] = {"enablePullDownRefresh":true,"usingComponents":{"none-data":"/cyq/component/business/none-data/index","van-popup":"/cyq/lib/ui/popup/index","van-toast":"/cyq/lib/ui/toast/index","poster":"/cyq/lib/ui/share/poster/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/view/activity/list/list.json'] = {"enablePullDownRefresh":true,"usingComponents":{"none-data":"/cyq/component/business/none-data/index","list-item":"/cyq/component/business/activity-item/index","van-toast":"/cyq/lib/ui/toast/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/view/activity/member/member.json'] = {"enablePullDownRefresh":true,"usingComponents":{"none-data":"/cyq/component/business/none-data/index","van-toast":"/cyq/lib/ui/toast/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['cyq/view/activity/success/success.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./cyq/view/activity/detail/detail.wxml"]=["./tmpl/loading/index.wxml",];__WXML_DEP__["./cyq/view/activity/list/list.wxml"]=["./tmpl/loading/index.wxml",];__WXML_DEP__["./cyq/view/activity/member/member.wxml"]=["./tmpl/loading/index.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8 || [];
__WXML_GLOBAL__.ops_set.$gwx8=z;
__WXML_GLOBAL__.ops_init.$gwx8=true;
var nv_require=function(){var nnm={"p_./cyq/lib/ui/wxs/array.wxs":np_0,"p_./cyq/lib/ui/wxs/bem.wxs":np_1,"p_./cyq/lib/ui/wxs/memoize.wxs":np_2,"p_./cyq/lib/ui/wxs/object.wxs":np_3,"p_./cyq/lib/ui/wxs/utils.wxs":np_4,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./cyq/lib/ui/info/index.wxml']={};
f_['./cyq/lib/ui/info/index.wxml']['utils'] =f_['./cyq/lib/ui/wxs/utils.wxs'] || nv_require("p_./cyq/lib/ui/wxs/utils.wxs");
f_['./cyq/lib/ui/info/index.wxml']['utils']();

f_['./cyq/lib/ui/popup/index.wxml']={};
f_['./cyq/lib/ui/popup/index.wxml']['utils'] =f_['./cyq/lib/ui/wxs/utils.wxs'] || nv_require("p_./cyq/lib/ui/wxs/utils.wxs");
f_['./cyq/lib/ui/popup/index.wxml']['utils']();

f_['./cyq/lib/ui/wxs/array.wxs'] = nv_require("p_./cyq/lib/ui/wxs/array.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_isArray(nv_array){return(nv_array && nv_array.nv_constructor === 'Array')};nv_module.nv_exports.nv_isArray = nv_isArray;return nv_module.nv_exports;}

f_['./cyq/lib/ui/wxs/bem.wxs'] = nv_require("p_./cyq/lib/ui/wxs/bem.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_array = nv_require('p_./cyq/lib/ui/wxs/array.wxs')();var nv_object = nv_require('p_./cyq/lib/ui/wxs/object.wxs')();var nv_PREFIX = 'van-';function nv_join(nv_name,nv_mods){nv_name = nv_PREFIX + nv_name;nv_mods = nv_mods.nv_map((function (nv_mod){return(nv_name + '--' + nv_mod)}));nv_mods.nv_unshift(nv_name);return(nv_mods.nv_join(' '))};function nv_traversing(nv_mods,nv_conf){if (!nv_conf){return};if (typeof nv_conf === 'string' || typeof nv_conf === 'number'){nv_mods.nv_push(nv_conf)} else if (nv_array.nv_isArray(nv_conf)){nv_conf.nv_forEach((function (nv_item){nv_traversing(nv_mods,nv_item)}))} else if (typeof nv_conf === 'object'){nv_object.nv_keys(nv_conf).nv_forEach((function (nv_key){nv_conf[((nt_0=(nv_key),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] && nv_mods.nv_push(nv_key)}))}};function nv_bem(nv_name,nv_conf){var nv_mods = [];nv_traversing(nv_mods,nv_conf);return(nv_join(nv_name,nv_mods))};nv_module.nv_exports.nv_bem = nv_bem;return nv_module.nv_exports;}

f_['./cyq/lib/ui/wxs/memoize.wxs'] = nv_require("p_./cyq/lib/ui/wxs/memoize.wxs");
function np_2(){var nv_module={nv_exports:{}};function nv_isPrimitive(nv_value){var nv_type = typeof nv_value;return((nv_type === 'boolean' || nv_type === 'number' || nv_type === 'string' || nv_type === 'undefined' || nv_value === null))};function nv_call(nv_fn,nv_args){if (nv_args.nv_length === 2){return(nv_fn(nv_args[(0)],nv_args[(1)]))};if (nv_args.nv_length === 1){return(nv_fn(nv_args[(0)]))};return(nv_fn())};function nv_serializer(nv_args){if (nv_args.nv_length === 1 && nv_isPrimitive(nv_args[(0)])){return(nv_args[(0)])};var nv_obj = ({});for(var nv_i = 0;nv_i < nv_args.nv_length;nv_i++){nv_obj[((nt_5=('key' + nv_i),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))] = nv_args[((nt_6=(nv_i),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))]};return(nv_JSON.nv_stringify(nv_obj))};function nv_memoize(nv_fn){arguments.nv_length=arguments.length;var nv_cache = ({});return((function (){arguments.nv_length=arguments.length;var nv_key = nv_serializer(arguments);if (nv_cache[((nt_7=(nv_key),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))] === undefined){nv_cache[((nt_8=(nv_key),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))] = nv_call(nv_fn,arguments)};return(nv_cache[((nt_9=(nv_key),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))])}))};nv_module.nv_exports.nv_memoize = nv_memoize;return nv_module.nv_exports;}

f_['./cyq/lib/ui/wxs/object.wxs'] = nv_require("p_./cyq/lib/ui/wxs/object.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp('{|}|\x22','g');function nv_keys(nv_obj){return(nv_JSON.nv_stringify(nv_obj).nv_replace(nv_REGEXP,'').nv_split(',').nv_map((function (nv_item){return(nv_item.nv_split(':')[(0)])})))};nv_module.nv_exports.nv_keys = nv_keys;return nv_module.nv_exports;}

f_['./cyq/lib/ui/wxs/utils.wxs'] = nv_require("p_./cyq/lib/ui/wxs/utils.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_bem = nv_require('p_./cyq/lib/ui/wxs/bem.wxs')().nv_bem;var nv_memoize = nv_require('p_./cyq/lib/ui/wxs/memoize.wxs')().nv_memoize;nv_module.nv_exports = ({nv_bem:nv_memoize(nv_bem),nv_memoize:nv_memoize,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx8();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("cyq/lib/img_crop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.checkWebp=r,exports.getImgSrc=function(c){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return c.picUrls||c.AppImg||c.FirstCoverImg||c.SecondCoverImg||c.ThirdCoverImg||(t?"//s.autoimg.cn/sou/soum/images/default.png":"")},exports.imgCrop=function(i,g){if(!new RegExp("//.+".concat(t,".*").concat(a),"i").test(i))return i;return(function(i,g){return function(c,t){var n=/\/\/2sc2/;if(n.test(c))return o(c.replace(n,"//www2"),t)}(i,g)||function(c,t){var a=n.replace("/g","/?g"),o=new RegExp("".concat("(//)").concat("(.+)").concat("(\\.autoimg\\.cn/)").concat("(album/?)?").concat(a).concat("(userphotos/\\d+/\\d+/\\d+/\\d+/)?").concat("(ssq_|\\d+_|jh\\d+_)?").concat("(.+\\.(jpe?g|png|gif|bmp))"),"i");if(o.test(c))return c.replace(o,"$1m1$3clubdfs/$5".concat(t).concat(e,"$8"))}(i,g)||function(c,t){var n=new RegExp("".concat("(//)").concat("(car[01])").concat("(\\.m)?").concat("(\\.autoimg\\.cn/)").concat("([\\w/]+/)").concat("(.+_)?").concat("(.+\\.(jpe?g|png|gif|bmp))"),"i");if(n.test(c))return c.replace(n,"$1m0$4cardfs/$5".concat(t).concat(e,"$7"))}(i,g)||function(c,t){var n=new RegExp("".concat("(//)").concat("(img[23])").concat("(\\.autoimg\\.cn/)").concat("(travelplat|pano)").concat("(/g\\d+/M\\d+[A-F]?/[\\dA-z]+/[\\dA-z]+/)").concat("(.*autohome[^_]*__)?").concat("(.+\\.(jpe?g|png|gif|bmp))"),"i");if(n.test(c))return c.replace(n,"$1m1$3$4$5".concat(t).concat(e,"$7"))}(i,g)||function(c,t){var n=new RegExp("".concat("(//yc[01])").concat("(\\.autoimg\\.cn/)").concat("(imgs/yc/[\\w/]+/)").concat("(.+_)?").concat("(.+\\.(jpe?g|png|gif|bmp))"),"i");if(n.test(c))return c.replace(n,"$1$2$3".concat(t,"$5"))}(i,g)||function(e,o){var i=/\?image(View|Mogr)2.+/,g="(//qnwww[23]".concat(t,"youchuang").concat(n).concat(a,")"),p=new RegExp("".concat(g,"(\\?imageView2.+|\\?imageMogr2.+)?"),"i");if(i.test(e)||p.test(e)){var u=o.replace(/(\d+)x(\d+)(.+q(\d+).+)?/,(function(t,n,e,a){var o=arguments.length>4&&void 0!==arguments[4]?arguments[4]:87;void 0===c&&(c=r());var i="format/".concat(c?"webp":"jpg/q/".concat(o),"/");return"?imageView2/1/interlace/1/w/".concat(n,"/h/").concat(e,"/").concat(i)}));return i.test(e)?e.replace(i,"".concat(u)):e.replace(p,"$1".concat(u))}}(i,g)||o(i,g)}(i,g)||i).replace(/https?:/,"")},exports.imgScale=function(c){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2.56;if(!/iPad/i.test(navigator.userAgent))return c;return c.replace(/(\d+)x(\d+)/,(function(c,n,e){return"".concat(Math.ceil(n*t),"x").concat(Math.ceil(e*t))}))};var c,t="(\\.autoimg\\.cn/)",n="(/g\\d+/M\\d+[A-F]?/[\\dA-z]+/[\\dA-z]+/)",e="autohomecar__",a="(.+\\.(jpe?g|png|gif|bmp))";function o(c,t){var n=new RegExp("".concat("(//.+)").concat("(\\.autoimg\\.cn/)").concat("(.*)").concat("(/g\\d+/M\\d+[A-F]?/[\\dA-z]+/[\\dA-z]+/)").concat("(.*autohome[^_]*__)?").concat("(.+\\.(jpe?g|png|gif|bmp))"),"i");if(n.test(c))return c.replace(n,"$1$2$3$4".concat(t).concat(e,"$6"))}function r(){try{return 0===document.createElement("canvas").toDataURL("image/webp").indexOf("data:image/webp")}catch(c){return!1}}
},{isPage:false,isComponent:false,currentFile:'cyq/lib/img_crop.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("cyq/lib/ui/common/component.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../mixins/basic"),s=require("../mixins/observer/index");exports.VantComponent=function(a){var r;void 0===a&&(a={});var t,o,i,n={};t=a,o=n,i={data:"data",props:"properties",mixins:"behaviors",methods:"methods",beforeCreate:"created",created:"attached",mounted:"ready",relations:"relations",destroyed:"detached",classes:"externalClasses"},Object.keys(i).forEach((function(e){t[e]&&(o[i[e]]=t[e])}));var l=a.relation;l&&(n.relations=Object.assign(n.relations||{},((r={})["../"+l.name+"/index"]=l,r))),n.externalClasses=n.externalClasses||[],n.externalClasses.push("custom-class"),n.behaviors=n.behaviors||[],n.behaviors.push(e.basic),a.field&&n.behaviors.push("wx://form-field"),n.options={multipleSlots:!0,addGlobalClass:!0},s.observe(a,n),Component(n)};
},{isPage:false,isComponent:false,currentFile:'cyq/lib/ui/common/component.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("cyq/lib/ui/common/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/typeof");function e(t){return null!=t}function n(t){return/^\d+(\.\d+)?$/.test(t)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.isDef=e,exports.isObj=function(e){var n=t(e);return null!==e&&("object"===n||"function"===n)},exports.isNumber=n,exports.range=function(t,e,n){return Math.min(Math.max(t,e),n)},exports.nextTick=function(t){setTimeout((function(){t()}),1e3/30)};var r=null;exports.getSystemInfoSync=function(){return null==r&&(r=wx.getSystemInfoSync()),r},exports.addUnit=function(t){if(e(t))return n(t=String(t))?t+"px":t};
},{isPage:false,isComponent:false,currentFile:'cyq/lib/ui/common/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("cyq/lib/ui/mixins/basic.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.basic=Behavior({methods:{$emit:function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.triggerEvent.apply(this,e)},getRect:function(e,t){var r=this;return new Promise((function(i){wx.createSelectorQuery().in(r)[t?"selectAll":"select"](e).boundingClientRect((function(e){t&&Array.isArray(e)&&e.length&&i(e),!t&&e&&i(e)})).exec()}))}}});
},{isPage:false,isComponent:false,currentFile:'cyq/lib/ui/mixins/basic.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("cyq/lib/ui/mixins/observer/behavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.behavior=Behavior({methods:{set:function(e,t){var o=this;return new Promise((function(n){o.setData(e,(function(){t&&"function"==typeof t&&t.call(o),n()}))}))}}});
},{isPage:false,isComponent:false,currentFile:'cyq/lib/ui/mixins/observer/behavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("cyq/lib/ui/mixins/observer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("./behavior");exports.observe=function(r,i){var o=r.watch;if(i.behaviors.push(e.behavior),o){var t=i.properties||{};Object.keys(o).forEach((function(e){if(e in t){var r=t[e];null!==r&&"type"in r||(r={type:r}),r.observer=o[e],t[e]=r}})),i.properties=t}};
},{isPage:false,isComponent:false,currentFile:'cyq/lib/ui/mixins/observer/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("cyq/lib/ui/mixins/transition.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../common/utils"),t=function(e){return{enter:"van-"+e+"-enter van-"+e+"-enter-active enter-class enter-active-class","enter-to":"van-"+e+"-enter-to van-"+e+"-enter-active enter-to-class enter-active-class",leave:"van-"+e+"-leave van-"+e+"-leave-active leave-class leave-active-class","leave-to":"van-"+e+"-leave-to van-"+e+"-leave-active leave-to-class leave-active-class"}},n=function(){return new Promise((function(e){return setTimeout(e,1e3/30)}))};exports.transition=function(a){return Behavior({properties:{customStyle:String,show:{type:Boolean,value:a,observer:"observeShow"},duration:{type:null,value:300,observer:"observeDuration"},name:{type:String,value:"fade"}},data:{type:"",inited:!1,display:!1},attached:function(){this.data.show&&this.enter()},methods:{observeShow:function(e){e?this.enter():this.leave()},enter:function(){var a=this,s=this.data,i=s.duration,r=s.name,o=t(r),c=e.isObj(i)?i.enter:i;this.status="enter",this.$emit("before-enter"),Promise.resolve().then(n).then((function(){a.checkStatus("enter"),a.$emit("enter"),a.setData({inited:!0,display:!0,classes:o.enter,currentDuration:c})})).then(n).then((function(){a.checkStatus("enter"),a.transitionEnded=!1,a.setData({classes:o["enter-to"]})})).catch((function(){}))},leave:function(){var a=this;if(this.data.display){var s=this.data,i=s.duration,r=s.name,o=t(r),c=e.isObj(i)?i.leave:i;this.status="leave",this.$emit("before-leave"),Promise.resolve().then(n).then((function(){a.checkStatus("leave"),a.$emit("leave"),a.setData({classes:o.leave,currentDuration:c})})).then(n).then((function(){a.checkStatus("leave"),a.transitionEnded=!1,setTimeout((function(){return a.onTransitionEnd()}),c),a.setData({classes:o["leave-to"]})})).catch((function(){}))}},checkStatus:function(e){if(e!==this.status)throw new Error("incongruent status: "+e)},onTransitionEnd:function(){if(!this.transitionEnded){this.transitionEnded=!0,this.$emit("after-"+this.status);var e=this.data,t=e.show,n=e.display;!t&&n&&this.setData({display:!1})}}}})};
},{isPage:false,isComponent:false,currentFile:'cyq/lib/ui/mixins/transition.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("cyq/lib/ui/share/poster/poster.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),r={selector:"#poster"};function t(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments.length>1?arguments[1]:void 0;t=e(e({},r),t);var n=getCurrentPages(),l=n[n.length-1];o&&(l=o);var s=l.selectComponent(t.selector);return delete t.selector,s}t.create=function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],r=arguments.length>1?arguments[1]:void 0,o=t({},r);if(o)return t({},r).onCreate(e);console.error('请设置组件的id="poster"!!!')};exports.default=t;
},{isPage:false,isComponent:false,currentFile:'cyq/lib/ui/share/poster/poster.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("cyq/lib/ui/toast/toast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(){return(e=Object.assign||function(e){for(var t,n=1,o=arguments.length;n<o;n++)for(var r in t=arguments[n])Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);return e}).apply(this,arguments)};Object.defineProperty(exports,"__esModule",{value:!0});var t=require("../common/utils"),n={type:"text",mask:!1,message:"",show:!0,zIndex:1e3,duration:2e3,position:"middle",forbidClick:!1,loadingType:"circular",selector:"#van-toast"},o=[],r=e({},n);function s(e){return t.isObj(e)?e:{message:e}}function i(t){var n,i=e(e({},r),s(t)),a=(i.context||(n=getCurrentPages())[n.length-1]).selectComponent(i.selector);if(a)return delete i.context,delete i.selector,a.clear=function(){a.setData({show:!1}),i.onClose&&i.onClose()},o.push(a),a.setData(i),clearTimeout(a.timer),i.duration>0&&(a.timer=setTimeout((function(){a.clear(),o=o.filter((function(e){return e!==a}))}),i.duration)),a;console.warn("未找到 van-toast 节点，请确认 selector 及 context 是否正确")}var a=function(t){return function(n){return i(e({type:t},s(n)))}};i.loading=a("loading"),i.success=a("success"),i.fail=a("fail"),i.clear=function(){o.forEach((function(e){e.clear()})),o=[]},i.setDefaultOptions=function(e){Object.assign(r,e)},i.resetDefaultOptions=function(){r=e({},n)},exports.default=i;
},{isPage:false,isComponent:false,currentFile:'cyq/lib/ui/toast/toast.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("cyq/requests/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t="https://chat.api.autohome.com.cn/c1/s1/api/";module.exports={getActivityDetailById:{url:t+"getActivity",method:"get"},getActivityListById:{url:t+"userActivityList",method:"get"},getActivityMemberById:{url:t+"getActivityMemberList",method:"get"},postActivityApply:{url:t+"setActivityMember",method:"post"},postActivityCancelApply:{url:t+"updateActivityMemberState",method:"post"},getPosterCode:{url:"https://wxcar.api.autohome.com.cn/api/Article/GetWxQRcode",method:"get"},getUserJoinStatus:{url:t+"isJoinActivity",method:"get"},getSeriesMenubySearch:{url:"".concat("https://openapi.autohome.com.cn","/autohome/uc-news-quickappservice/car/series_menubysearch"),method:"get"}};
},{isPage:false,isComponent:false,currentFile:'cyq/requests/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("cyq/requests/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/classCallCheck"),t=require("../../@babel/runtime/helpers/createClass"),r=n(require("./api.js")),u=n(require("../../config.js")),a=n(require("../../utils/util.js")),i=n(require("../../utils/cache/cacheutil.js"));function n(e){return e&&e.__esModule?e:{default:e}}var s,c,o={method:"GET",data:{_appid:"car"},cache:!0},l=0,p=function(){function n(){e(this,n)}return t(n,[{key:"_request",value:function(e,t){var r=e.url,u=e.method,i=void 0===u?"GET":u,n=e.data,s=void 0===n?{}:n,o=e.header,p=void 0===o?{}:o;return p["content-type"]=p["content-type"]||("POST"===i.toLocaleUpperCase()?"application/x-www-form-urlencoded;charset=utf-8":"application/json"),c=i.toLocaleUpperCase(),this._processparams(p,s),new Promise((function(e,u){var n=0;!function c(){++n>=50?u("访问超时"):l>=4?setTimeout(c,100):wx["UPLOAD"===i.toLocaleUpperCase()?"uploadFile":"request"]({url:r,header:p,name:"file",filePath:s.img||"",formData:s,data:s,method:i,success:function(t){t.data="string"==typeof t.data?JSON.parse(t.data):t.data,e(t.data),a.default.log(r+"请求成功! 参数:"+JSON.stringify(s))},fail:function(e){u(e.errMsg),a.default.error(r+"请求失败!  参数:"+JSON.stringify(s)+"\r\n 原因:"+e.errMsg)},complete:function(){l--,t&&t()}})}()}))}},{key:"_processparams",value:function(e,t){var r=getApp();r.userInfo;t._appid||(t._appid=u.default.appid),t._v=u.default.version,("POST"==c||!s||a.default.timestamp()>s+180)&&(s=a.default.timestamp()),t._timestamp=s,t._sign=a.default.sign(t),e["auto-sign"]=t._sign.replace(/\s+/g,""),e["auto-agent"]=r.globalData.autohomeua.replace(/\s+/g,"")}},{key:"_cache",value:function(e,t,r,u){var n=this;return new Promise((function(s,c){i.default.get(e).then((function(u){return u&&(u.cache=!0,-1==t&&n._request(r).then((function(r){return i.default.put(e,r,t)}))),u||n._request(r)}),(function(t){return a.default.log("Request._cache:key"+e+t),n._request(r)})).then((function(r){if(0==r.returncode){var a=u&&u(r)||r;!a.cache&&i.default.put(e,a,t),s(a)}else c(r.message||r.returncode&&"请求失败"||"非标准JSON")}),c)}))}},{key:"_requset2",value:function(e,t){return(t=a.default.extend(!0,{},o,r.default[e],t)).cache&&t.key?this._cache(t.key,t.seconds,t):this._request(t)}},{key:"getAuthorize",value:function(e){return this._requset2("authorize",e)}},{key:"getSeriesMenubySearch",value:function(e){return this._requset2("getSeriesMenubySearch",e)}},{key:"getActivityDetailById",value:function(e){return this._requset2("getActivityDetailById",e)}},{key:"getActivityListById",value:function(e){return this._requset2("getActivityListById",e)}},{key:"getActivityMemberById",value:function(e){return this._requset2("getActivityMemberById",e)}},{key:"postActivityApply",value:function(e){return this._requset2("postActivityApply",e)}},{key:"postActivityCancelApply",value:function(e){return this._requset2("postActivityCancelApply",e)}},{key:"getPosterCode",value:function(e){return this._requset2("getPosterCode",e)}},{key:"getUserJoinStatus",value:function(e){return this._requset2("getUserJoinStatus",e)}}]),n}();module.exports=new p;
},{isPage:false,isComponent:false,currentFile:'cyq/requests/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("cyq/view/activity/detail/posterConfig-new.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getConfigNew=void 0;exports.getConfigNew=function(e){return console.log("_this.data.shareCoverCacheNew",e.data.shareCoverCacheNew),{width:590,height:1094,debug:!1,preload:!0,pixelRatio:2,images:[{x:0,y:0,width:590,height:1094,url:"http://www3.autoimg.cn/lightapp/g22/M13/2C/E1/autohomecar__ChsF22BtWt6AFDHKAABrfFXRRvU161.png",zIndex:1},{x:94,y:194,width:400,height:300,borderRadius:8,url:e.data.shareCoverCacheNew,zIndex:2},{x:80,y:870,width:140,height:140,url:e.data.shareCodeCache,zIndex:2}],texts:[{x:80,y:566,width:660,lineHeight:50,lineNum:2,text:e.data.detailData.title,fontWeight:"bold",fontSize:40,color:"#111e36",zIndex:2},{x:112,y:678,width:800,lineHeight:44,lineNum:1,text:e.data.detailData.gatherTime.replace(/-/g,".")+" ~ "+e.data.detailData.endTime.replace(/-/g,"."),fontSize:24,color:"#7E8DA6",zIndex:2},{x:112,y:718,width:400,lineHeight:44,lineNum:2,text:e.data.detailData.address,fontSize:24,color:"#7E8DA6",zIndex:2},{x:80,y:780,width:440,lineHeight:48,lineNum:1,text:1===e.data.detailData.payType?"免费":e.data.detailData.cost,fontSize:32,fontWeight:"bold",fontFamily:"DINCondensed-Bold",color:"#f9712c",zIndex:2},{x:236,y:930,text:"长按小程序二维码",fontSize:28,color:"#111e36",zIndex:2},{x:236,y:970,text:"进入汽车之家查看活动",fontSize:28,color:"#111e36",zIndex:2}]}};
},{isPage:false,isComponent:false,currentFile:'cyq/view/activity/detail/posterConfig-new.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("cyq/view/activity/detail/posterConfig-old.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getConfigOld=void 0;exports.getConfigOld=function(e){var t={width:750,height:956,debug:!1,preload:!0,pixelRatio:2,images:[{x:0,y:0,width:750,height:956,url:e.data.shareBgCache,zIndex:1},{x:80,y:196,width:210,height:280,borderRadius:8,url:e.data.shareCoverCache,zIndex:2},{x:80,y:736,width:140,height:140,url:e.data.shareCodeCache,zIndex:2}],texts:[{x:320,y:234,width:660,lineHeight:48,lineNum:3,text:e.data.detailData.title,fontWeight:"bold",fontSize:42,color:"#111e36",zIndex:2},{x:1===e.data.detailData.payType?320:360,y:476,width:440,lineHeight:48,lineNum:1,text:1===e.data.detailData.payType?"免费":e.data.detailData.cost,fontSize:48,fontWeight:"bold",fontFamily:"DINCondensed-Bold",color:"#f9712c",zIndex:2},{x:80,y:548,width:1150,lineHeight:44,lineNum:1,text:e.data.detailData.gatherTime.replace(/-/g,".")+" ~ "+e.data.detailData.endTime.replace(/-/g,"."),fontSize:32,color:"#111e36",zIndex:2},{x:80,y:604,width:1150,lineHeight:44,lineNum:2,text:e.data.detailData.address,fontSize:32,color:"#111e36",zIndex:2},{x:240,y:800,text:"长按小程序二维码",fontSize:30,color:"#111e36",zIndex:2},{x:240,y:844,text:"进入汽车之家查看活动",fontSize:30,color:"#111e36",zIndex:2}]};return 1!=e.data.detailData.payType&&t.images.push({x:320,y:440,width:32,height:32,borderRadius:0,url:e.data.shareMoneyCache,zIndex:2}),t};
},{isPage:false,isComponent:false,currentFile:'cyq/view/activity/detail/posterConfig-old.js'});$gwx8_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_0 || [];
function gz$gwx8_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'itemData']],[3,'categoryName']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_0=true;
var x=['./cyq/component/business/activity-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/component/business/activity-item/index.wxml'] = [$gwx8_XC_0, './cyq/component/business/activity-item/index.wxml'];else __wxAppCode__['cyq/component/business/activity-item/index.wxml'] = $gwx8_XC_0( './cyq/component/business/activity-item/index.wxml' );
	;__wxRoute = "cyq/component/business/activity-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/component/business/activity-item/index.js";define("cyq/component/business/activity-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=(e=require("../../../../utils/dayjs.js"))&&e.__esModule?e:{default:e};Component({properties:{listData:{type:Object,observer:function(){var e=this.data.listData;e.endTimeFormat=(0,a.default)(e.endTime).format("YYYY-MM-DD HH:MM"),e.gatherTime=e.gatherTime.slice(0,-9).replace(/-/g,"."),e.headImages?e.headImages=e.headImages.split(","):e.headImages=[],this.setData({itemData:e})}}},data:{itemData:{}}});
},{isPage:false,isComponent:true,currentFile:'cyq/component/business/activity-item/index.js'});require("cyq/component/business/activity-item/index.js");$gwx8_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_1 || [];
function gz$gwx8_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isLogin']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_1=true;
var x=['./cyq/component/business/none-data/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_1_1()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/component/business/none-data/index.wxml'] = [$gwx8_XC_1, './cyq/component/business/none-data/index.wxml'];else __wxAppCode__['cyq/component/business/none-data/index.wxml'] = $gwx8_XC_1( './cyq/component/business/none-data/index.wxml' );
	;__wxRoute = "cyq/component/business/none-data/index";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/component/business/none-data/index.js";define("cyq/component/business/none-data/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isLogin:{type:Boolean,value:!0}},data:{},methods:{goLogin:function(){wx.navigateTo({url:"/view/login/login",success:function(o){}})}}});
},{isPage:false,isComponent:true,currentFile:'cyq/component/business/none-data/index.js'});require("cyq/component/business/none-data/index.js");$gwx8_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_2 || [];
function gz$gwx8_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[3,'custom-class '],[[7],[3,'classPrefix']],[3,' '],[[2,'?:'],[[7],[3,'isImageName']],[1,'van-icon--image'],[[2,'+'],[[2,'+'],[[7],[3,'classPrefix']],[1,'-']],[[7],[3,'name']]]]])
Z([a,[[2,'?:'],[[7],[3,'color']],[[2,'+'],[[2,'+'],[1,'color: '],[[7],[3,'color']]],[1,';']],[1,'']],[[2,'?:'],[[7],[3,'size']],[[2,'+'],[[2,'+'],[1,'font-size: '],[[7],[3,'sizeWithUnit']]],[1,';']],[1,'']],[[7],[3,'customStyle']]])
Z([[2,'||'],[[2,'!=='],[[7],[3,'info']],[1,null]],[[7],[3,'dot']]])
Z([3,'van-icon__info'])
Z([[7],[3,'dot']])
Z([[7],[3,'info']])
Z([[7],[3,'isImageName']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_2=true;
var x=['./cyq/lib/ui/icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_2_1()
var cF=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,3,e,s,gg)){hG.wxVkey=1
var cI=_mz(z,'van-info',['customClass',4,'dot',1,'info',2],[],e,s,gg)
_(hG,cI)
}
var oH=_v()
_(cF,oH)
if(_oz(z,7,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
_(r,cF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/lib/ui/icon/index.wxml'] = [$gwx8_XC_2, './cyq/lib/ui/icon/index.wxml'];else __wxAppCode__['cyq/lib/ui/icon/index.wxml'] = $gwx8_XC_2( './cyq/lib/ui/icon/index.wxml' );
	;__wxRoute = "cyq/lib/ui/icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/lib/ui/icon/index.js";define("cyq/lib/ui/icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=require("../common/component"),e=require("../common/utils");t.VantComponent({props:{dot:Boolean,info:null,size:{type:null,observer:"setSizeWithUnit"},color:String,customStyle:String,classPrefix:{type:String,value:"van-icon"},name:{type:String,observer:function(t){this.setData({isImageName:-1!==t.indexOf("/")})}}},data:{sizeWithUnit:null},methods:{onClick:function(){this.$emit("click")},setSizeWithUnit:function(t){this.setData({sizeWithUnit:e.addUnit(t)})}}});
},{isPage:false,isComponent:true,currentFile:'cyq/lib/ui/icon/index.js'});require("cyq/lib/ui/icon/index.js");$gwx8_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_3 || [];
function gz$gwx8_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'&&'],[[2,'!=='],[[7],[3,'info']],[1,null]],[[2,'!=='],[[7],[3,'info']],[1,'']]],[[7],[3,'dot']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_3=true;
var x=['./cyq/lib/ui/info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_3_1()
var lK=_v()
_(r,lK)
if(_oz(z,0,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/lib/ui/info/index.wxml'] = [$gwx8_XC_3, './cyq/lib/ui/info/index.wxml'];else __wxAppCode__['cyq/lib/ui/info/index.wxml'] = $gwx8_XC_3( './cyq/lib/ui/info/index.wxml' );
	;__wxRoute = "cyq/lib/ui/info/index";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/lib/ui/info/index.js";define("cyq/lib/ui/info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),require("../common/component").VantComponent({props:{dot:Boolean,info:null,customStyle:String}});
},{isPage:false,isComponent:true,currentFile:'cyq/lib/ui/info/index.js'});require("cyq/lib/ui/info/index.js");$gwx8_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_4 || [];
function gz$gwx8_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class van-loading '],[[2,'?:'],[[7],[3,'vertical']],[1,'van-loading--vertical'],[1,'']]])
Z([3,'item in 12'])
Z([3,'index'])
Z([[2,'==='],[[7],[3,'type']],[1,'spinner']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_4=true;
var x=['./cyq/lib/ui/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_4_1()
var tM=_n('view')
_rz(z,tM,'class',0,e,s,gg)
var eN=_v()
_(tM,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
if(_oz(z,3,xQ,oP,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
return oR
}
eN.wxXCkey=2
_2z(z,1,bO,e,s,gg,eN,'item','index','index')
var hU=_n('slot')
_(tM,hU)
_(r,tM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/lib/ui/loading/index.wxml'] = [$gwx8_XC_4, './cyq/lib/ui/loading/index.wxml'];else __wxAppCode__['cyq/lib/ui/loading/index.wxml'] = $gwx8_XC_4( './cyq/lib/ui/loading/index.wxml' );
	;__wxRoute = "cyq/lib/ui/loading/index";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/lib/ui/loading/index.js";define("cyq/lib/ui/loading/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=require("../common/component"),e=require("../common/utils");t.VantComponent({props:{color:String,vertical:Boolean,type:{type:String,value:"circular"},size:{type:String,observer:"setSizeWithUnit"},textSize:{type:String,observer:"setTextSizeWithUnit"}},methods:{setSizeWithUnit:function(t){this.setData({sizeWithUnit:e.addUnit(t)})},setTextSizeWithUnit:function(t){this.set({textSizeWithUnit:e.addUnit(t)})}}});
},{isPage:false,isComponent:true,currentFile:'cyq/lib/ui/loading/index.js'});require("cyq/lib/ui/loading/index.js");$gwx8_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_5 || [];
function gz$gwx8_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'noop'])
Z([3,'van-overlay'])
Z([a,[3,'z-index: '],[[7],[3,'zIndex']],[3,'; '],[[7],[3,'customStyle']]])
Z([[7],[3,'duration']])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_5=true;
var x=['./cyq/lib/ui/overlay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_5_1()
var cW=_mz(z,'van-transition',['bind:tap',0,'catch:touchmove',1,'customClass',1,'customStyle',2,'duration',3,'show',4],[],e,s,gg)
var oX=_n('slot')
_(cW,oX)
_(r,cW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/lib/ui/overlay/index.wxml'] = [$gwx8_XC_5, './cyq/lib/ui/overlay/index.wxml'];else __wxAppCode__['cyq/lib/ui/overlay/index.wxml'] = $gwx8_XC_5( './cyq/lib/ui/overlay/index.wxml' );
	;__wxRoute = "cyq/lib/ui/overlay/index";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/lib/ui/overlay/index.js";define("cyq/lib/ui/overlay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),require("../common/component").VantComponent({props:{show:Boolean,customStyle:String,duration:{type:null,value:300},zIndex:{type:Number,value:1}},methods:{onClick:function(){this.$emit("click")},noop:function(){}}});
},{isPage:false,isComponent:true,currentFile:'cyq/lib/ui/overlay/index.js'});require("cyq/lib/ui/overlay/index.js");$gwx8_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_6 || [];
function gz$gwx8_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'overlay']])
Z([3,'onClickOverlay'])
Z([[7],[3,'overlayStyle']])
Z([[7],[3,'duration']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([[7],[3,'inited']])
Z([3,'onTransitionEnd'])
Z([a,[3,'custom-class '],[[7],[3,'classes']],[3,' '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'popup']],[[4],[[5],[[5],[[7],[3,'position']]],[[9],[[9],[[8],'round',[[7],[3,'round']]],[[8],'safe',[[7],[3,'safeAreaInsetBottom']]]],[[8],'safeTop',[[7],[3,'safeAreaInsetTop']]]]]]]]])
Z([a,[3,'z-index: '],z[5],[3,'; -webkit-transition-duration:'],[[7],[3,'currentDuration']],[3,'ms; transition-duration:'],[[7],[3,'currentDuration']],[3,'ms; '],[[2,'?:'],[[7],[3,'display']],[1,''],[1,'display: none;']],[3,';'],[[7],[3,'customStyle']]])
Z([[7],[3,'closeable']])
Z([3,'onClickCloseIcon'])
Z([a,[3,'van-popup__close-icon van-popup__close-icon--'],[[7],[3,'closeIconPosition']]])
Z([[7],[3,'closeIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_6=true;
var x=['./cyq/lib/ui/popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_6_1()
var aZ=_v()
_(r,aZ)
if(_oz(z,0,e,s,gg)){aZ.wxVkey=1
var e2=_mz(z,'van-overlay',['bind:click',1,'customStyle',1,'duration',2,'show',3,'zIndex',4],[],e,s,gg)
_(aZ,e2)
}
var t1=_v()
_(r,t1)
if(_oz(z,6,e,s,gg)){t1.wxVkey=1
var b3=_mz(z,'view',['bind:transitionend',7,'class',1,'style',2],[],e,s,gg)
var x5=_n('slot')
_(b3,x5)
var o4=_v()
_(b3,o4)
if(_oz(z,10,e,s,gg)){o4.wxVkey=1
var o6=_mz(z,'van-icon',['bind:tap',11,'class',1,'name',2],[],e,s,gg)
_(o4,o6)
}
o4.wxXCkey=1
o4.wxXCkey=3
_(t1,b3)
}
aZ.wxXCkey=1
aZ.wxXCkey=3
t1.wxXCkey=1
t1.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/lib/ui/popup/index.wxml'] = [$gwx8_XC_6, './cyq/lib/ui/popup/index.wxml'];else __wxAppCode__['cyq/lib/ui/popup/index.wxml'] = $gwx8_XC_6( './cyq/lib/ui/popup/index.wxml' );
	;__wxRoute = "cyq/lib/ui/popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/lib/ui/popup/index.js";define("cyq/lib/ui/popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../common/component"),t=require("../mixins/transition");e.VantComponent({classes:["enter-class","enter-active-class","enter-to-class","leave-class","leave-active-class","leave-to-class"],mixins:[t.transition(!1)],props:{round:Boolean,closeable:Boolean,customStyle:String,overlayStyle:String,transition:{type:String,observer:"observeClass"},zIndex:{type:Number,value:100},overlay:{type:Boolean,value:!0},closeIcon:{type:String,value:"cross"},closeIconPosition:{type:String,value:"top-right"},closeOnClickOverlay:{type:Boolean,value:!0},position:{type:String,value:"center",observer:"observeClass"},safeAreaInsetBottom:{type:Boolean,value:!0},safeAreaInsetTop:{type:Boolean,value:!1}},created:function(){this.observeClass()},methods:{onClickCloseIcon:function(){this.$emit("close")},onClickOverlay:function(){this.$emit("click-overlay"),this.data.closeOnClickOverlay&&this.$emit("close")},observeClass:function(){var e=this.data,t=e.transition,o=e.position,s={name:t||o};"none"===t&&(s.duration=0),this.setData(s)}}});
},{isPage:false,isComponent:true,currentFile:'cyq/lib/ui/popup/index.js'});require("cyq/lib/ui/popup/index.js");$gwx8_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_7 || [];
function gz$gwx8_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_7=true;
var x=['./cyq/lib/ui/share/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/lib/ui/share/index/index.wxml'] = [$gwx8_XC_7, './cyq/lib/ui/share/index/index.wxml'];else __wxAppCode__['cyq/lib/ui/share/index/index.wxml'] = $gwx8_XC_7( './cyq/lib/ui/share/index/index.wxml' );
	;__wxRoute = "cyq/lib/ui/share/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/lib/ui/share/index/index.js";define("cyq/lib/ui/share/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/objectSpread2"),i={drawBlock:function(t){var i=t.text,e=t.width,o=void 0===e?0:e,s=t.height,n=t.x,h=t.y,r=t.paddingLeft,a=void 0===r?0:r,c=t.paddingRight,x=void 0===c?0:c,d=t.borderWidth,l=t.backgroundColor,u=t.borderColor,f=t.borderRadius,g=void 0===f?0:f,P=t.opacity,v=void 0===P?1:P,p=0,m=0,w=0;if(void 0!==i){var b=this._getTextWidth("string"==typeof i.text?i:i.text);p=b>o?b:o,p+=a+a;var y=i.textAlign,I=void 0===y?"left":y;i.text;w=s/2+h,m="left"===I?n+a:"center"===I?p/2+n:n+p-x}else p=o;l&&(this.ctx.save(),this.ctx.setGlobalAlpha(v),this.ctx.setFillStyle(l),g>0?(this._drawRadiusRect(n,h,p,s,g),this.ctx.fill()):this.ctx.fillRect(this.toPx(n),this.toPx(h),this.toPx(p),this.toPx(s)),this.ctx.restore()),d&&(this.ctx.save(),this.ctx.setGlobalAlpha(v),this.ctx.setStrokeStyle(u),this.ctx.setLineWidth(this.toPx(d)),g>0?(this._drawRadiusRect(n,h,p,s,g),this.ctx.stroke()):this.ctx.strokeRect(this.toPx(n),this.toPx(h),this.toPx(p),this.toPx(s)),this.ctx.restore()),i&&this.drawText(Object.assign(i,{x:m,y:w}))},drawText:function(i){var e=this,o=i.x,s=i.y,n=(i.fontSize,i.color,i.baseLine),h=(i.textAlign,i.text);i.opacity,i.width,i.lineNum,i.lineHeight;if("[object Array]"===Object.prototype.toString.call(h)){var r={x:o,y:s,baseLine:n};h.forEach((function(i){r.x+=i.marginLeft||0;var o=e._drawSingleText(Object.assign(i,t({},r)));r.x+=o+(i.marginRight||0)}))}else this._drawSingleText(i)},drawImage:function(t){var i=t.imgPath,e=t.x,o=t.y,s=t.w,n=t.h,h=t.sx,r=t.sy,a=t.sw,c=t.sh,x=t.borderRadius,d=void 0===x?0:x,l=t.borderWidth,u=void 0===l?0:l,f=t.borderColor;this.ctx.save(),d>0?(this._drawRadiusRect(e,o,s,n,d),this.ctx.strokeStyle="rgba(255,255,255,0)",this.ctx.stroke(),this.ctx.clip(),this.ctx.drawImage(i,this.toPx(h),this.toPx(r),this.toPx(a),this.toPx(c),this.toPx(e),this.toPx(o),this.toPx(s),this.toPx(n)),u>0&&(this.ctx.setStrokeStyle(f),this.ctx.setLineWidth(this.toPx(u)),this.ctx.stroke())):this.ctx.drawImage(i,this.toPx(h),this.toPx(r),this.toPx(a),this.toPx(c),this.toPx(e),this.toPx(o),this.toPx(s),this.toPx(n)),this.ctx.restore()},drawLine:function(t){var i=t.startX,e=t.startY,o=t.endX,s=t.endY,n=t.color,h=t.width;this.ctx.save(),this.ctx.beginPath(),this.ctx.setStrokeStyle(n),this.ctx.setLineWidth(this.toPx(h)),this.ctx.moveTo(this.toPx(i),this.toPx(e)),this.ctx.lineTo(this.toPx(o),this.toPx(s)),this.ctx.stroke(),this.ctx.closePath(),this.ctx.restore()},downloadResource:function(t){var i=this,e=t.images,o=void 0===e?[]:e,s=t.pixelRatio,n=void 0===s?1:s,h=[];return this.drawArr=[],o.forEach((function(t,e){return h.push(i._downloadImageAndInfo(t,e,n))})),Promise.all(h)},initCanvas:function(t,i,e){var o=this;return new Promise((function(s){o.setData({pxWidth:o.toPx(t),pxHeight:o.toPx(i),debug:e},s)}))}},e={_drawRadiusRect:function(t,i,e,o,s){var n=s/2;this.ctx.beginPath(),this.ctx.moveTo(this.toPx(t+n),this.toPx(i)),this.ctx.lineTo(this.toPx(t+e-n),this.toPx(i)),this.ctx.arc(this.toPx(t+e-n),this.toPx(i+n),this.toPx(n),2*Math.PI*(3/4),2*Math.PI*1),this.ctx.lineTo(this.toPx(t+e),this.toPx(i+o-n)),this.ctx.arc(this.toPx(t+e-n),this.toPx(i+o-n),this.toPx(n),0,2*Math.PI*(1/4)),this.ctx.lineTo(this.toPx(t+n),this.toPx(i+o)),this.ctx.arc(this.toPx(t+n),this.toPx(i+o-n),this.toPx(n),2*Math.PI*(1/4),2*Math.PI*.5),this.ctx.lineTo(this.toPx(t),this.toPx(i+n)),this.ctx.arc(this.toPx(t+n),this.toPx(i+n),this.toPx(n),2*Math.PI*.5,2*Math.PI*(3/4))},_getTextWidth:function(t){var i=this,e=[];"[object Object]"===Object.prototype.toString.call(t)?e.push(t):e=t;var o=0;return e.forEach((function(t){var e=t.fontSize,s=t.text,n=t.marginLeft,h=void 0===n?0:n,r=t.marginRight,a=void 0===r?0:r;i.ctx.setFontSize(i.toPx(e)),o+=i.ctx.measureText(s).width+h+a})),this.toRpx(o)},_drawSingleText:function(t){var i=this,e=t.x,o=t.y,s=t.fontSize,n=t.color,h=t.baseLine,r=t.textAlign,a=void 0===r?"left":r,c=t.text,x=t.opacity,d=void 0===x?1:x,l=t.textDecoration,u=void 0===l?"none":l,f=t.width,g=t.lineNum,P=void 0===g?1:g,v=t.lineHeight,p=void 0===v?0:v,m=t.fontWeight,w=void 0===m?"normal":m,b=t.fontStyle,y=void 0===b?"normal":b,I=t.fontFamily,R=void 0===I?"sans-serif":I;this.ctx.save(),this.ctx.beginPath(),this.ctx.font=y+" "+w+" "+this.toPx(s,!0)+"px "+R,this.ctx.setGlobalAlpha(d),this.ctx.setFillStyle(n),this.ctx.setTextBaseline(h),this.ctx.setTextAlign(a);var T=this.toRpx(this.ctx.measureText(c).width),S=[];if(T>f){for(var k="",_=1,A=0;A<=c.length-1;A++)k+=c[A],this.toRpx(this.ctx.measureText(k).width)>=f?(_===P&&A!==c.length-1&&(k=k.substring(0,k.length-1)+"..."),_<=P&&S.push(k),k="",_++):_<=P&&A===c.length-1&&S.push(k);T=f}else S.push(c);if(S.forEach((function(t,n){i.ctx.fillText(t,i.toPx(e),i.toPx(o+(p||s)*n))})),this.ctx.restore(),"none"!==u){var z=o;if("line-through"===u){z=o;switch(h){case"top":z+=s/2+5;break;case"middle":break;case"bottom":z-=s/2+5;break;default:z-=s/2-5}}this.ctx.save(),this.ctx.moveTo(this.toPx(e),this.toPx(z)),this.ctx.lineTo(this.toPx(e)+this.toPx(T),this.toPx(z)),this.ctx.setStrokeStyle(n),this.ctx.stroke(),this.ctx.restore()}return T}},o={_downloadImageAndInfo:function(t,i,e){var o=this;return new Promise((function(s,n){var h=t.x,r=t.y,a=t.url,c=t.zIndex,x=a;o._downImage(x,i).then((function(t){return o._getImageInfo(t,i)})).then((function(n){var a,x,d=n.imgPath,l=n.imgInfo,u=t.borderRadius||0,f=t.width,g=t.height,P=o.toRpx(l.width/e),v=o.toRpx(l.height/e);P/v<=f/g?(a=0,x=(v-P/f*g)/2):(x=0,a=(P-v/g*f)/2),o.drawArr.push({type:"image",borderRadius:u,borderWidth:t.borderWidth,borderColor:t.borderColor,zIndex:void 0!==c?c:i,imgPath:d,sx:a,sy:x,sw:P-2*a,sh:v-2*x,x:h,y:r,w:f,h:g}),s()})).catch((function(t){return n(t)}))}))},_downImage:function(t){var i=this;return new Promise((function(e,o){/^http/.test(t)&&!new RegExp(wx.env.USER_DATA_PATH).test(t)?wx.downloadFile({url:i._mapHttpToHttps(t),success:function(t){200===t.statusCode?e(t.tempFilePath):o(t.errMsg)},fail:function(t){o(t)}}):e(t)}))},_getImageInfo:function(t,i){return new Promise((function(e,o){wx.getImageInfo({src:t,success:function(o){e({imgPath:t,imgInfo:o,index:i})},fail:function(t){o(t)}})}))},toPx:function(t,i){return i?parseInt(t*this.factor*this.pixelRatio):t*this.factor*this.pixelRatio},toRpx:function(t,i){return i?parseInt(t/this.factor):t/this.factor},_mapHttpToHttps:function(t){if(t.indexOf(":")<0)return t;var i=t.split(":");return 2===i.length&&"http"===i[0]?(i[0]="https","".concat(i[0],":").concat(i[1])):t}};Component({properties:{},created:function(){var t=wx.getSystemInfoSync().screenWidth;this.factor=t/750},methods:Object.assign({getHeight:function(i){var e=function(t){var i=t.lineHeight||t.fontSize;return"top"===t.baseLine?i:"middle"===t.baseLine?i/2:0},o=[];(i.blocks||[]).forEach((function(t){o.push(t.y+t.height)})),(i.texts||[]).forEach((function(i){var s;"[object Array]"===Object.prototype.toString.call(i.text)?i.text.forEach((function(n){s=e(t(t({},n),{},{baseLine:i.baseLine})),o.push(i.y+s)})):(s=e(i),o.push(i.y+s))})),(i.images||[]).forEach((function(t){o.push(t.y+t.height)})),(i.lines||[]).forEach((function(t){o.push(t.startY),o.push(t.endY)}));var s=o.sort((function(t,i){return i-t})),n=0;return s.length>0&&(n=s[0]),i.height<n||!i.height?n:i.height},create:function(t){var i=this;this.ctx=wx.createCanvasContext("canvasid",this),this.pixelRatio=t.pixelRatio||1;var e=this.getHeight(t);this.initCanvas(t.width,e,t.debug).then((function(){t.backgroundColor&&(i.ctx.save(),i.ctx.setFillStyle(t.backgroundColor),i.ctx.fillRect(0,0,i.toPx(t.width),i.toPx(e)),i.ctx.restore());var o=t.texts,s=void 0===o?[]:o,n=(t.images,t.blocks),h=void 0===n?[]:n,r=t.lines,a=void 0===r?[]:r,c=i.drawArr.concat(s.map((function(t){return t.type="text",t.zIndex=t.zIndex||0,t}))).concat(h.map((function(t){return t.type="block",t.zIndex=t.zIndex||0,t}))).concat(a.map((function(t){return t.type="line",t.zIndex=t.zIndex||0,t})));c.sort((function(t,i){return t.zIndex-i.zIndex})),c.forEach((function(t){"image"===t.type?i.drawImage(t):"text"===t.type?i.drawText(t):"block"===t.type?i.drawBlock(t):"line"===t.type&&i.drawLine(t)}));var x=wx.getSystemInfoSync().platform,d=0;"android"===x&&(d=300),i.ctx.draw(!1,(function(){setTimeout((function(){wx.canvasToTempFilePath({canvasId:"canvasid",success:function(t){i.triggerEvent("success",t.tempFilePath)},fail:function(t){i.triggerEvent("fail",t)}},i)}),d)}))})).catch((function(t){wx.showToast({icon:"none",title:t.errMsg||"生成失败"}),console.error(t)}))}},i,e,o)});
},{isPage:false,isComponent:true,currentFile:'cyq/lib/ui/share/index/index.js'});require("cyq/lib/ui/share/index/index.js");$gwx8_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_8 || [];
function gz$gwx8_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCreate'])
Z([3,'onCreateFail'])
Z([3,'onCreateSuccess'])
Z([3,'poster'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_8=true;
var x=['./cyq/lib/ui/share/poster/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_8_1()
var h9=_n('view')
_rz(z,h9,'bindtap',0,e,s,gg)
var o0=_n('slot')
_(h9,o0)
_(r,h9)
var cAB=_mz(z,'we-canvas',['bind:fail',1,'bind:success',1,'id',2],[],e,s,gg)
_(r,cAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/lib/ui/share/poster/index.wxml'] = [$gwx8_XC_8, './cyq/lib/ui/share/poster/index.wxml'];else __wxAppCode__['cyq/lib/ui/share/poster/index.wxml'] = $gwx8_XC_8( './cyq/lib/ui/share/poster/index.wxml' );
	;__wxRoute = "cyq/lib/ui/share/poster/index";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/lib/ui/share/poster/index.js";define("cyq/lib/ui/share/poster/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{config:{type:Object,value:{}},preload:{type:Boolean,value:!1},hideLoading:{type:Boolean,value:!0}},ready:function(){var t=this;if(this.data.preload){var o=this.selectComponent("#poster");this.downloadStatus="doing",o.downloadResource(this.data.config).then((function(){t.downloadStatus="success",t.trigger("downloadSuccess")})).catch((function(o){t.downloadStatus="fail",t.trigger("downloadFail",o)}))}},methods:{trigger:function(t,o){this.listener&&"function"==typeof this.listener[t]&&this.listener[t](o)},once:function(t,o){void 0===this.listener&&(this.listener={}),this.listener[t]=o},downloadResource:function(t){var o=this;return new Promise((function(e,n){t&&(o.downloadStatus=null);var i=o.selectComponent("#poster");o.downloadStatus&&"fail"!==o.downloadStatus?"success"===o.downloadStatus?e():(o.once("downloadSuccess",(function(){return e()})),o.once("downloadFail",(function(t){return n(t)}))):i.downloadResource(o.data.config).then((function(){o.downloadStatus="success",e()})).catch((function(t){return n(t)}))}))},onCreate:function(){var t=this,o=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return!this.data.hideLoading&&wx.showLoading({mask:!0,title:"生成中"}),this.downloadResource("boolean"==typeof o&&o).then((function(){!t.data.hideLoading&&wx.hideLoading(),t.selectComponent("#poster").create(t.data.config)})).catch((function(o){!t.data.hideLoading&&wx.hideLoading(),wx.showToast({icon:"none",title:o.errMsg||"生成失败"}),console.error(o),t.triggerEvent("fail",o)}))},onCreateSuccess:function(t){var o=t.detail;this.triggerEvent("success",o)},onCreateFail:function(t){console.error(t),this.triggerEvent("fail",t)}}});
},{isPage:false,isComponent:true,currentFile:'cyq/lib/ui/share/poster/index.js'});require("cyq/lib/ui/share/poster/index.js");$gwx8_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_9 || [];
function gz$gwx8_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'mask']],[[7],[3,'forbidClick']]])
Z([[2,'?:'],[[7],[3,'mask']],[1,''],[1,'background-color: transparent;']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([3,'van-toast__container'])
Z([a,[3,'z-index: '],z[3]])
Z(z[2])
Z([3,'noop'])
Z([a,[3,'van-toast van-toast--'],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'text']],[1,'text'],[1,'icon']],[3,' van-toast--'],[[7],[3,'position']]])
Z([[2,'==='],[[7],[3,'type']],[1,'text']])
Z([[2,'==='],[[7],[3,'type']],[1,'loading']])
Z([3,'white'])
Z([3,'van-toast__loading'])
Z([[7],[3,'loadingType']])
Z([3,'van-toast__icon'])
Z([[7],[3,'type']])
Z([[7],[3,'message']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_9=true;
var x=['./cyq/lib/ui/toast/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_9_1()
var lCB=_v()
_(r,lCB)
if(_oz(z,0,e,s,gg)){lCB.wxVkey=1
var aDB=_mz(z,'van-overlay',['customStyle',1,'show',1,'zIndex',2],[],e,s,gg)
_(lCB,aDB)
}
var tEB=_mz(z,'van-transition',['customClass',4,'customStyle',1,'show',2],[],e,s,gg)
var eFB=_mz(z,'view',['catch:touchmove',7,'class',1],[],e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,9,e,s,gg)){bGB.wxVkey=1
}
else{bGB.wxVkey=2
var oHB=_v()
_(bGB,oHB)
if(_oz(z,10,e,s,gg)){oHB.wxVkey=1
var oJB=_mz(z,'van-loading',['color',11,'customClass',1,'type',2],[],e,s,gg)
_(oHB,oJB)
}
else{oHB.wxVkey=2
var fKB=_mz(z,'van-icon',['class',14,'name',1],[],e,s,gg)
_(oHB,fKB)
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,16,e,s,gg)){xIB.wxVkey=1
}
oHB.wxXCkey=1
oHB.wxXCkey=3
oHB.wxXCkey=3
xIB.wxXCkey=1
}
var cLB=_n('slot')
_(eFB,cLB)
bGB.wxXCkey=1
bGB.wxXCkey=3
_(tEB,eFB)
_(r,tEB)
lCB.wxXCkey=1
lCB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/lib/ui/toast/index.wxml'] = [$gwx8_XC_9, './cyq/lib/ui/toast/index.wxml'];else __wxAppCode__['cyq/lib/ui/toast/index.wxml'] = $gwx8_XC_9( './cyq/lib/ui/toast/index.wxml' );
	;__wxRoute = "cyq/lib/ui/toast/index";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/lib/ui/toast/index.js";define("cyq/lib/ui/toast/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),require("../common/component").VantComponent({props:{show:Boolean,mask:Boolean,message:String,forbidClick:Boolean,zIndex:{type:Number,value:1e3},type:{type:String,value:"text"},loadingType:{type:String,value:"circular"},position:{type:String,value:"middle"}},methods:{noop:function(){}}});
},{isPage:false,isComponent:true,currentFile:'cyq/lib/ui/toast/index.js'});require("cyq/lib/ui/toast/index.js");$gwx8_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_10 || [];
function gz$gwx8_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'inited']])
Z([3,'onTransitionEnd'])
Z([a,[3,'van-transition custom-class '],[[7],[3,'classes']]])
Z([a,[3,'-webkit-transition-duration:'],[[7],[3,'currentDuration']],[3,'ms; transition-duration:'],[[7],[3,'currentDuration']],[3,'ms; '],[[2,'?:'],[[7],[3,'display']],[1,''],[1,'display: none;']],[3,' '],[[7],[3,'customStyle']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_10=true;
var x=['./cyq/lib/ui/transition/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_10_1()
var oNB=_v()
_(r,oNB)
if(_oz(z,0,e,s,gg)){oNB.wxVkey=1
var cOB=_mz(z,'view',['bind:transitionend',1,'class',1,'style',2],[],e,s,gg)
var oPB=_n('slot')
_(cOB,oPB)
_(oNB,cOB)
}
oNB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/lib/ui/transition/index.wxml'] = [$gwx8_XC_10, './cyq/lib/ui/transition/index.wxml'];else __wxAppCode__['cyq/lib/ui/transition/index.wxml'] = $gwx8_XC_10( './cyq/lib/ui/transition/index.wxml' );
	;__wxRoute = "cyq/lib/ui/transition/index";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/lib/ui/transition/index.js";define("cyq/lib/ui/transition/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../common/component"),s=require("../mixins/transition");e.VantComponent({classes:["enter-class","enter-active-class","enter-to-class","leave-class","leave-active-class","leave-to-class"],mixins:[s.transition(!0)]});
},{isPage:false,isComponent:true,currentFile:'cyq/lib/ui/transition/index.js'});require("cyq/lib/ui/transition/index.js");$gwx8_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_11 || [];
function gz$gwx8_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_11=true;
var x=['./cyq/view/activity/apply/apply.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_11_1()
var aRB=_n('van-toast')
_rz(z,aRB,'id',0,e,s,gg)
_(r,aRB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/view/activity/apply/apply.wxml'] = [$gwx8_XC_11, './cyq/view/activity/apply/apply.wxml'];else __wxAppCode__['cyq/view/activity/apply/apply.wxml'] = $gwx8_XC_11( './cyq/view/activity/apply/apply.wxml' );
	;__wxRoute = "cyq/view/activity/apply/apply";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/view/activity/apply/apply.js";define("cyq/view/activity/apply/apply.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=i(require("../../../requests/request.js")),a=i(require("../../../lib/ui/toast/toast.js")),e=i(require("../../../../service/user.js"));function i(t){return t&&t.__esModule?t:{default:t}}Page({data:{userinfo:!1,propData:{},name:"",phone:"",num:1,curPrice:0,minusBtnActive:!1,plusBtnActive:!0,isDoingApply:!1,isIphoneX:!1},onLoad:function(t){this.setData({isIphoneX:getApp().globalData.isIphoneX});var a=this;this.getOpenerEventChannel().on("appendApplyFromDetail",(function(t){a.setData({propData:t,curPrice:t.price*a.data.num})})),this.getUserInfo()},onShow:function(){getApp().ah_stat().pvBegin("autowx_home_join_activity_pv")},onHide:function(){getApp().ah_stat().pvEnd("autowx_home_join_activity_pv")},onUnload:function(){getApp().ah_stat().pvEnd("autowx_home_join_activity_pv")},submitApply:function(){var i=this;if(getApp().ah_stat().Event.stat("evt","click","autowx_home_takein_activity_click"),!this.data.isDoingApply)if(e.default.getUser())if(this.data.name)if(this.data.phone)if(/^[1][3,4,5,6,7,8,9][0-9]{9}$/.test(this.data.phone)){this.setData({isDoingApply:!0});try{t.default.getActivityDetailById({data:{activityId:this.data.propData.id,_appid:"app"}}).then((function(t){if(0===t.returncode)if(1===t.result.applyState){var e={data:{uc_ticket:i.data.userinfo.data.session,activityId:i.data.propData.id,name:i.data.name,phone:i.data.phone,number:i.data.num,_appid:"app"}};i.postActivityApply(e)}else 0===t.result.applyState?(0,a.default)("报名未开始"):2===t.result.applyState?(0,a.default)("报名已结束"):3===t.result.applyState&&(0,a.default)("报名已取消");else(0,a.default)("网络异常")}))}catch(t){(0,a.default)("网络异常")}finally{this.setData({isDoingApply:!1})}}else(0,a.default)("请输入正确的手机号");else(0,a.default)("手机号不能为空");else(0,a.default)("姓名不能为空");else e.default.authorizelogin()},postActivityApply:function(e){var i=this;try{t.default.postActivityApply(e).then((function(t){0===t.returncode?wx.redirectTo({url:"/cyq/view/activity/success/success?id=".concat(i.data.propData.id),fail:function(){(0,a.default)("网络异常")}}):101===t.returncode?(0,a.default)(t.message):(0,a.default)("网络异常，报名失败")}))}catch(t){(0,a.default)("网络异常")}},getUserInfo:function(){var t=wx.getStorageSync("cachekey.userinfo");t?this.setData({userinfo:t}):(this.setData({userinfo:!1}),e.default.authorizelogin())},minusNum:function(){if(this.data.minusBtnActive){var t=--this.data.num;t<=1&&this.setData({minusBtnActive:!1}),t<=this.data.propData.maxNum-this.data.propData.curNum&&this.setData({plusBtnActive:!0}),this.setData({num:t}),this.setData({curPrice:this.data.propData.price*this.data.num})}},plusNum:function(t){if(this.data.plusBtnActive){var a=++this.data.num;a>1&&this.setData({minusBtnActive:!0}),a!==this.data.propData.maxNum-this.data.propData.curNum&&10!==a||this.setData({plusBtnActive:!1}),this.setData({num:a}),this.setData({curPrice:this.data.propData.price*this.data.num})}},confirmName:function(t){this.setData({name:t.detail.value.replace(/\s+/g,"")})},confirmPhone:function(t){this.setData({phone:t.detail.value})}});
},{isPage:true,isComponent:true,currentFile:'cyq/view/activity/apply/apply.js'});require("cyq/view/activity/apply/apply.js");$gwx8_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_12 || [];
function gz$gwx8_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([[7],[3,'noneData']])
Z([a,[3,'detail-wrapper '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'isx'],[1,'']]])
Z([[2,'!'],[[7],[3,'isNewStyle']]])
Z([3,'detail-content'])
Z([[6],[[7],[3,'detailData']],[3,'categoryName']])
Z([[6],[[7],[3,'detailData']],[3,'cyqName']])
Z([3,'detail-content detail-content--new'])
Z(z[7])
Z(z[8])
Z([[6],[[7],[3,'detailData']],[3,'introduction']])
Z([[6],[[7],[3,'detailData']],[3,'imgs']])
Z([3,'index'])
Z(z[13])
Z([[6],[[6],[[7],[3,'detailData']],[3,'editorInfoFormat']],[3,'length']])
Z([[6],[[7],[3,'detailData']],[3,'editorInfoFormat']])
Z(z[14])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([[6],[[7],[3,'item']],[3,'desc']])
Z([[2,'!'],[[7],[3,'isCreator']]])
Z([3,'hideMoreOperation'])
Z([3,'bottom'])
Z([[7],[3,'moreOperationVisible']])
Z([3,'van-toast'])
Z([3,'onPosterFail'])
Z([3,'onPosterSuccess'])
Z([[7],[3,'posterConfig']])
Z([3,'poster'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_12=true;
var x=['./cyq/view/activity/detail/detail.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_12_1()
var eTB=_n('view')
_rz(z,eTB,'class',0,e,s,gg)
var bUB=e_[x[0]].i
_ai(bUB,x[1],e_,x[0],1,118)
var xWB=_v()
_(eTB,xWB)
var oXB=_oz(z,2,e,s,gg)
var fYB=_gd(x[0],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[0],1,171)
var oVB=_v()
_(eTB,oVB)
if(_oz(z,3,e,s,gg)){oVB.wxVkey=1
var h1B=_n('none-data')
_(oVB,h1B)
}
else{oVB.wxVkey=2
var c3B=_n('view')
_rz(z,c3B,'class',4,e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,5,e,s,gg)){o4B.wxVkey=1
var t7B=_n('view')
_rz(z,t7B,'class',6,e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,7,e,s,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(t7B,b9B)
if(_oz(z,8,e,s,gg)){b9B.wxVkey=1
}
e8B.wxXCkey=1
b9B.wxXCkey=1
_(o4B,t7B)
}
else{o4B.wxVkey=2
var o0B=_n('view')
_rz(z,o0B,'class',9,e,s,gg)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,10,e,s,gg)){xAC.wxVkey=1
}
var oBC=_v()
_(o0B,oBC)
if(_oz(z,11,e,s,gg)){oBC.wxVkey=1
}
xAC.wxXCkey=1
oBC.wxXCkey=1
_(o4B,o0B)
}
var l5B=_v()
_(c3B,l5B)
if(_oz(z,12,e,s,gg)){l5B.wxVkey=1
var fCC=_v()
_(l5B,fCC)
var cDC=function(oFC,hEC,cGC,gg){
var lIC=_v()
_(cGC,lIC)
if(_oz(z,15,oFC,hEC,gg)){lIC.wxVkey=1
}
lIC.wxXCkey=1
return cGC
}
fCC.wxXCkey=2
_2z(z,13,cDC,e,s,gg,fCC,'item','index','index')
}
var a6B=_v()
_(c3B,a6B)
if(_oz(z,16,e,s,gg)){a6B.wxVkey=1
var aJC=_v()
_(a6B,aJC)
var tKC=function(bMC,eLC,oNC,gg){
var oPC=_v()
_(oNC,oPC)
if(_oz(z,19,bMC,eLC,gg)){oPC.wxVkey=1
}
var fQC=_v()
_(oNC,fQC)
if(_oz(z,20,bMC,eLC,gg)){fQC.wxVkey=1
var cRC=_v()
_(fQC,cRC)
if(_oz(z,21,bMC,eLC,gg)){cRC.wxVkey=1
}
cRC.wxXCkey=1
}
oPC.wxXCkey=1
fQC.wxXCkey=1
return oNC
}
aJC.wxXCkey=2
_2z(z,17,tKC,e,s,gg,aJC,'item','index','index')
}
o4B.wxXCkey=1
l5B.wxXCkey=1
a6B.wxXCkey=1
_(oVB,c3B)
var o2B=_v()
_(oVB,o2B)
if(_oz(z,22,e,s,gg)){o2B.wxVkey=1
}
var hSC=_mz(z,'van-popup',['round',-1,'bind:close',23,'position',1,'show',2],[],e,s,gg)
_(oVB,hSC)
o2B.wxXCkey=1
}
var oTC=_n('van-toast')
_rz(z,oTC,'id',26,e,s,gg)
_(eTB,oTC)
oVB.wxXCkey=1
oVB.wxXCkey=3
oVB.wxXCkey=3
bUB.pop()
_(r,eTB)
var cUC=_mz(z,'poster',['bind:fail',27,'bind:success',1,'config',2,'id',3],[],e,s,gg)
_(r,cUC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/view/activity/detail/detail.wxml'] = [$gwx8_XC_12, './cyq/view/activity/detail/detail.wxml'];else __wxAppCode__['cyq/view/activity/detail/detail.wxml'] = $gwx8_XC_12( './cyq/view/activity/detail/detail.wxml' );
	;__wxRoute = "cyq/view/activity/detail/detail";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/view/activity/detail/detail.js";define("cyq/view/activity/detail/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=d(require("../../../requests/request.js")),i=d(require("../../../../service/user.js")),s=d(require("../../../lib/ui/toast/toast.js")),r=d(require("../../../lib/ui/share/poster/poster.js")),o=require("./posterConfig-old.js"),n=require("./posterConfig-new.js");function d(t){return t&&t.__esModule?t:{default:t}}var l=require("../../../lib/img_crop.js").imgCrop;Page({data:{networkAwait:!0,networkFailed:!1,isNewStyle:!1,noneData:!1,userinfo:!1,optionsData:{},isCreator:!1,moreOperationVisible:!1,detailData:{},imgList:[],shareWrapperVisible:!1,shareTipsVisible:!1,posterConfig:{},posterUrl:"",userJoinStatus:0,isInitShare:!1,isDoingShare:!1,isIphoneX:!1,isFullMember:!1,shareCodeCache:"",shareBgCache:"",shareCoverCache:"",shareMoneyCache:""},onLoad:function(t){getApp().ah_stat().Event.stat("evt","show","autowx_carfriend_activity_detail_show"),this.getUserInfo(),this.setData({optionsData:t,isIphoneX:getApp().globalData.isIphoneX}),this.init(this.data.optionsData)},onShow:function(){getApp().ah_stat().pvBegin("autowx_home_activity_detail_pv"),this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight}),this.data.needReload&&this.init(this.data.optionsData)},onHide:function(){getApp().ah_stat().pvEnd("autowx_home_activity_detail_pv")},onUnload:function(){getApp().ah_stat().pvEnd("autowx_home_activity_detail_pv")},onPullDownRefresh:function(){this.setData({networkAwait:!0,networkFailed:!1,noneData:!1,isCreator:!1,moreOperationVisible:!1,detailData:{},imgList:[],shareWrapperVisible:!1,shareTipsVisible:!1,posterConfig:{},posterUrl:"",userJoinStatus:0,isDoingShare:!1,isFullMember:!1,isInitShare:!1,shareCoverCache:"",needReload:!1}),this.init(this.data.optionsData),wx.stopPullDownRefresh()},onShareAppMessage:function(){return this.setData({navigationHidden:!0,navigationBarHeight:0}),getApp().globalShareAction({title:this.data.detailData.title,imageUrl:this.data.imgList[0],path:"/cyq/view/activity/detail/detail?id=".concat(this.data.optionsData.id)})},init:function(t){var e={data:{activityId:t.id,_appid:"app"}};if(this.getDetailData(e),this.data.userinfo){var a={data:{activityId:t.id,memberId:this.data.userinfo.data.userid,_appid:"app"}};this.getUserJoinStatus(a)}this.setData({needReload:!1,shareBgCache:this.proxyImgUrl("https://s.autoimg.cn/club/cyq/mp/image/bg_poster.jpg"),shareMoneyCache:this.proxyImgUrl("https://s.autoimg.cn/club/cyq/mp/image/icon_money.png")})},reloadData:function(){this.init(this.data.optionsData)},getDetailData:function(i){var s=this;try{a.default.getActivityDetailById(i).then((function(a){if(0===a.returncode){var i=a.result,r=[];i.editorInfo&&(r=JSON.parse(i.editorInfo)),i.gatherTime=i.gatherTime.slice(0,-3),i.endTime=i.endTime.slice(0,-3),i.imgs=i.imgs?i.imgs.split(","):[];var o=r.filter((function(t){return 2===t.type})).map((function(t){return t.img.imgUrl})),n=!1;i.headImages?i.headImages=i.headImages.split(","):i.headImages=[],s.data.userinfo&&i.memberId===s.data.userinfo.data.userid&&(n=!0);var d=l(i.coverImg,"0x0_c412_");s.setData({isNewStyle:!!i.coverWh,imgList:[i.coverImg].concat(e(i.imgs),e(o)),isFullMember:i.registerNumber>=i.maxNumber,isCreator:n,isInitShare:!0,detailData:t(t({},i),{},{editorInfoFormat:r}),shareCoverCacheNew:s.proxyImgUrl(i.coverImg),shareCoverCache:s.proxyImgUrl(d)}),s.makeShareInfo()}else s.setData({noneData:!0,networkAwait:!1,networkFailed:!1})}))}catch(t){this.setData({networkAwait:!1,networkFailed:!0})}},makeShareInfo:function(t){var e=this,i={data:{objid:this.data.detailData.id,type:26}};try{a.default.getPosterCode(i).then((function(t){0===t.returncode&&(e.setData({shareCodeCache:e.proxyImgUrl(t.result.replace("100x100","200x200"))}),e.getPosterImage())}))}catch(t){}finally{this.setData({networkAwait:!1,networkFailed:!1})}},previewImg:function(t){wx.previewImage({current:t.target.dataset.src,urls:this.data.imgList})},showMoreOperation:function(t){this.setData({moreOperationVisible:!0})},hideMoreOperation:function(){this.setData({moreOperationVisible:!1})},shareActivity:function(){getApp().ah_stat().Event.stat("evt","click","autowx_home_activity_detail_fx_click"),this.data.isDoingShare||(this.setData({shareWrapperVisible:!0,shareTipsVisible:!1}),this.data.posterUrl||(s.default.loading({loadingType:"spinner",message:"生成中"}),this.getShareActivityCode()))},getShareActivityCode:function(){var t=this;if(!this.data.isInitShare)if(this.data.shareCodeCache)this.getPosterImage();else try{var e={data:{objid:this.data.detailData.id,type:26}};this.setData({isDoingShare:!0}),a.default.getPosterCode(e).then((function(e){0===e.returncode?(t.setData({shareCodeCache:t.proxyImgUrl(e.result.replace("100x100","200x200"))}),t.getPosterImage()):(0,s.default)("网络异常")}))}catch(t){(0,s.default)("网络异常")}finally{this.setData({isDoingShare:!1})}},getPosterImage:function(){var t=this.data.isNewStyle?(0,n.getConfigNew)(this):(0,o.getConfigOld)(this);this.setData({posterConfig:t},(function(){r.default.create()}))},saveSharePoster:function(){if(!this.data.shareTipsVisible){s.default.loading({duration:0,loadingType:"spinner",message:"保存中"});var t=this;wx.getSetting({success:function(e){e.authSetting["scope.writePhotosAlbum"]?t.saveImageToPhotos(t):wx.authorize({scope:"scope.writePhotosAlbum",success:function(){t.saveImageToPhotos(t)},fail:function(){s.default.clear(),wx.previewImage({current:t.data.posterUrl,urls:[t.data.posterUrl]})}})}})}},saveImageToPhotos:function(t){wx.saveImageToPhotosAlbum({filePath:t.data.posterUrl,success:function(e){t.setData({shareTipsVisible:!0})},fail:function(e){wx.previewImage({current:t.data.posterUrl,urls:[t.data.posterUrl]})},complete:function(){s.default.clear()}})},closeShare:function(){this.setData({shareWrapperVisible:!1})},doNothing:function(){},getUserJoinStatus:function(t){var e=this;try{a.default.getUserJoinStatus(t).then((function(t){0===t.returncode?e.setData({userJoinStatus:t.result.isJoin}):(0,s.default)("网络异常")}))}catch(t){(0,s.default)("网络异常")}},cancelApply:function(){var t=this;if(getApp().ah_stat().Event.stat("evt","click","autowx_home_activity_detail_qxbm_click"),!i.default.getUser())return(0,s.default)("您尚未登录"),void this.hideMoreOperation();if(0===this.data.detailData.applyState)return(0,s.default)("报名未开始，无法取消报名哟"),void this.hideMoreOperation();if(2===this.data.detailData.applyState)return(0,s.default)("报名已结束，不能取消报名啦"),void this.hideMoreOperation();if(3===this.data.detailData.applyState)return(0,s.default)("报名已结束，不能取消报名啦"),void this.hideMoreOperation();try{a.default.getUserJoinStatus({data:{activityId:this.data.detailData.id||this.data.optionsData.id,memberId:this.data.userinfo.data.userid,_appid:"app"}}).then((function(e){if(0===e.returncode)if(t.setData({userJoinStatus:e.result.isJoin}),t.data.userJoinStatus){var a={data:{uc_ticket:t.data.userinfo.data.session,activityId:t.data.detailData.id,_appid:"app"}};t.postCancelApply(a)}else t.hideMoreOperation(),(0,s.default)("您尚未报名");else t.hideMoreOperation(),(0,s.default)("网络异常")}))}catch(t){this.hideMoreOperation(),(0,s.default)("网络异常")}},postCancelApply:function(t){var e=this;try{a.default.postActivityCancelApply(t).then((function(t){if(0===t.returncode){e.hideMoreOperation(),(0,s.default)("取消报名成功");var a={data:{activityId:e.data.optionsData.id,_appid:"app"}},i={data:{activityId:e.data.optionsData.id,memberId:e.data.userinfo.data.userid,_appid:"app"}};e.getDetailData(a),e.getUserJoinStatus(i)}else e.hideMoreOperation(),(0,s.default)("网络异常")}))}catch(t){this.hideMoreOperation(),(0,s.default)("网络异常")}},viewMember:function(){var t=this;getApp().ah_stat().Event.stat("evt","click","autowx_home_activity_detail_bmlist_click"),i.default.getUser()?"已取消"!==this.data.detailData.viewState?wx.navigateTo({url:"/cyq/view/activity/member/member",success:function(e){e.eventChannel.emit("appendMemberFromDetail",{id:t.data.detailData.id,title:t.data.detailData.title,state:t.data.detailData.state,curNum:t.data.detailData.registerNumber,maxNum:t.data.detailData.maxNumber})},fail:function(){(0,s.default)("当前网络不可用")}}):(0,s.default)("活动已取消"):i.default.authorizelogin()},applyActivity:function(){var t=this;getApp().ah_stat().Event.stat("evt","click","autowx_home_activity_detail_bm_click"),i.default.getUser()?wx.navigateTo({url:"/cyq/view/activity/apply/apply",success:function(e){e.eventChannel.emit("appendApplyFromDetail",{id:t.data.detailData.id,title:t.data.detailData.title,curNum:t.data.detailData.registerNumber,maxNum:t.data.detailData.maxNumber,price:t.data.detailData.cost})},fail:function(){(0,s.default)("网络异常")}}):i.default.authorizelogin()},getUserInfo:function(){var t=wx.getStorageSync("cachekey.userinfo");t?this.setData({userinfo:t}):this.setData({userinfo:!1})},proxyImgUrl:function(t){if(t){var e=t.split("//"),a=e[1].split("/")[0].split(".")[0],i=e[1].indexOf("/"),s=e[1].substring(i);return-1!=s.indexOf("?")&&(s=s.split("?")[0]),"".concat("https://open.autohome.com.cn/img","?domain=").concat(a,"&url=").concat(s)}},onPosterSuccess:function(t){var e=t.detail;this.setData({posterUrl:e,isInitShare:!1}),s.default.clear()},onPosterFail:function(){this.setData({posterUrl:"",isInitShare:!1}),s.default.clear()}});
},{isPage:true,isComponent:true,currentFile:'cyq/view/activity/detail/detail.js'});require("cyq/view/activity/detail/detail.js");$gwx8_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_13 || [];
function gz$gwx8_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([[7],[3,'noneData']])
Z([[2,'!'],[[2,'!'],[[7],[3,'userinfo']]]])
Z([[7],[3,'listData']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'tapItem'])
Z([[6],[[7],[3,'item']],[3,'memberId']])
Z(z[6])
Z([[7],[3,'item']])
Z([[7],[3,'loadingMoreVisible']])
Z([3,'arcloading'])
Z([[2,'!'],[[7],[3,'loadingPageEnd']]])
Z([[2,'&&'],[[7],[3,'loadingPageEnd']],[[2,'>'],[[6],[[7],[3,'listData']],[3,'length']],[1,8]]])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_13=true;
var x=['./cyq/view/activity/list/list.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_13_1()
var lWC=_n('view')
_rz(z,lWC,'class',0,e,s,gg)
var aXC=e_[x[0]].i
_ai(aXC,x[1],e_,x[0],1,118)
var eZC=_v()
_(lWC,eZC)
var b1C=_oz(z,2,e,s,gg)
var o2C=_gd(x[0],b1C,e_,d_)
if(o2C){
var x3C=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
eZC.wxXCkey=3
o2C(x3C,x3C,eZC,gg)
gg.f=cur_globalf
}
else _w(b1C,x[0],1,171)
var tYC=_v()
_(lWC,tYC)
if(_oz(z,3,e,s,gg)){tYC.wxVkey=1
var o4C=_n('none-data')
_rz(z,o4C,'isLogin',4,e,s,gg)
_(tYC,o4C)
}
else{tYC.wxVkey=2
var c6C=_v()
_(tYC,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_mz(z,'list-item',['bindtap',7,'data-memberid',1,'id',2,'listData',3],[],c9C,o8C,gg)
_(o0C,aBD)
return o0C
}
c6C.wxXCkey=4
_2z(z,5,h7C,e,s,gg,c6C,'item','index','{{ item.id }}')
var f5C=_v()
_(tYC,f5C)
if(_oz(z,11,e,s,gg)){f5C.wxVkey=1
var tCD=_n('view')
_rz(z,tCD,'class',12,e,s,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,13,e,s,gg)){eDD.wxVkey=1
}
var bED=_v()
_(tCD,bED)
if(_oz(z,14,e,s,gg)){bED.wxVkey=1
}
eDD.wxXCkey=1
bED.wxXCkey=1
_(f5C,tCD)
}
f5C.wxXCkey=1
}
var oFD=_n('van-toast')
_rz(z,oFD,'id',15,e,s,gg)
_(lWC,oFD)
tYC.wxXCkey=1
tYC.wxXCkey=3
tYC.wxXCkey=3
aXC.pop()
_(r,lWC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/view/activity/list/list.wxml'] = [$gwx8_XC_13, './cyq/view/activity/list/list.wxml'];else __wxAppCode__['cyq/view/activity/list/list.wxml'] = $gwx8_XC_13( './cyq/view/activity/list/list.wxml' );
	;__wxRoute = "cyq/view/activity/list/list";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/view/activity/list/list.js";define("cyq/view/activity/list/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=i(require("../../../requests/request.js")),e=i(require("../../../lib/ui/toast/toast.js"));function i(t){return t&&t.__esModule?t:{default:t}}Page({data:{needLoginBackReload:!0,networkAwait:!0,networkFailed:!1,userinfo:!1,pageNum:1,pageSize:10,listData:[],noneData:!1,loadingPageEnd:!1,loadingMoreVisible:!1,isDoingGetData:!1},onLoad:function(t){getApp().ah_stat().Event.stat("evt","show","autowx_carfriend_activity_ownerlist_show"),this.getUserInfo(),this.init()},onShow:function(){getApp().ah_stat().pvBegin("autowx_home_activity_ownerlist_pv")},onHide:function(){getApp().ah_stat().pvEnd("autowx_home_activity_ownerlist_pv")},onUnload:function(){getApp().ah_stat().pvEnd("autowx_home_activity_ownerlist_pv")},onReachBottom:function(){this.data.isDoingGetData||this.data.loadingPageEnd||(this.setData({loadingMoreVisible:!0,loadingPageEnd:!1}),this.init())},onPullDownRefresh:function(){this.setData({needLoginBackReload:1,networkAwait:!0,networkFailed:!1,pageNum:1,listData:[],noneData:!1,loadingPageEnd:!1,loadingMoreVisible:!1,isDoingGetData:!1}),this.init(),wx.stopPullDownRefresh()},init:function(t){if(t&&2==t)this.setData({loadingMoreVisible:!1,noneData:!0,networkAwait:!1,networkFailed:!1});else if(this.data.userinfo){var a={data:{uc_ticket:this.data.userinfo.data.session,memberId:this.data.userinfo.data.userid,pageIndex:this.data.pageNum,pageSize:this.data.pageSize,_appid:"app"}};this.getListData(a)}else this.setData({loadingMoreVisible:!1,noneData:!0,networkAwait:!1,networkFailed:!1})},loginBackReload:function(){this.getUserInfo(),this.init()},reloadData:function(){this.init()},getListData:function(i){var n=this;if(!this.data.isDoingGetData)try{a.default.getActivityListById(i).then((function(a){if(0===a.returncode){var i=a.result;if(!i.list.length)return void(n.data.listData.length?n.setData({loadingPageEnd:!0,loadingMoreVisible:!0}):n.setData({loadingMoreVisible:!1,noneData:!0,networkAwait:!1,networkFailed:!1}));n.setData({noneData:!1}),i.list.length<n.data.pageSize?n.setData({loadingPageEnd:!0,loadingMoreVisible:!0}):n.setData({pageNum:++n.data.pageNum,loadingMoreVisible:!1}),n.setData({listData:[].concat(t(n.data.listData),t(i.list)),networkAwait:!1,networkFailed:!1})}else n.data.listData.length?((0,e.default)("网络异常"),n.setData({loadingMoreVisible:!1,noneData:!1,networkAwait:!1,networkFailed:!1})):n.setData({loadingMoreVisible:!1,noneData:!0,networkAwait:!1,networkFailed:!1})}))}catch(t){this.setData({loadingMoreVisible:!1,noneData:!1,networkAwait:!1,networkFailed:!0})}finally{this.setData({isDoingGetData:!1})}},getUserInfo:function(){var t=wx.getStorageSync("cachekey.userinfo");t?this.setData({userinfo:t}):this.setData({userinfo:!1})},tapItem:function(t){t.currentTarget.id;wx.navigateTo({url:"/cyq/view/activity/detail/detail?id=".concat(t.currentTarget.id,"&memberId=").concat(t.currentTarget.dataset.memberid),fail:function(){(0,e.default)("网络异常")}})}});
},{isPage:true,isComponent:true,currentFile:'cyq/view/activity/list/list.js'});require("cyq/view/activity/list/list.js");$gwx8_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_14 || [];
function gz$gwx8_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([[7],[3,'noneData']])
Z([[2,'!'],[[2,'!'],[[7],[3,'userinfo']]]])
Z([[7],[3,'listData']])
Z([[6],[[7],[3,'item']],[3,'memberId']])
Z([3,'member-info'])
Z([3,'member-name'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'role']],[1,1]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'number']],[1,1]])
Z([[7],[3,'isCreator']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'role']],[1,2]])
Z([[7],[3,'loadingMoreVisible']])
Z([3,'arcloading'])
Z([[2,'!'],[[7],[3,'loadingPageEnd']]])
Z([[2,'&&'],[[7],[3,'loadingPageEnd']],[[2,'>'],[[6],[[7],[3,'listData']],[3,'length']],[1,15]]])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_14=true;
var x=['./cyq/view/activity/member/member.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_14_1()
var oHD=_n('view')
_rz(z,oHD,'class',0,e,s,gg)
var fID=e_[x[0]].i
_ai(fID,x[1],e_,x[0],1,118)
var hKD=_v()
_(oHD,hKD)
var oLD=_oz(z,2,e,s,gg)
var cMD=_gd(x[0],oLD,e_,d_)
if(cMD){
var oND=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
hKD.wxXCkey=3
cMD(oND,oND,hKD,gg)
gg.f=cur_globalf
}
else _w(oLD,x[0],1,171)
var cJD=_v()
_(oHD,cJD)
if(_oz(z,3,e,s,gg)){cJD.wxVkey=1
var lOD=_n('none-data')
_rz(z,lOD,'isLogin',4,e,s,gg)
_(cJD,lOD)
}
else{cJD.wxVkey=2
var tQD=_v()
_(cJD,tQD)
var eRD=function(oTD,bSD,xUD,gg){
var fWD=_n('view')
_rz(z,fWD,'class',7,oTD,bSD,gg)
var hYD=_n('view')
_rz(z,hYD,'class',8,oTD,bSD,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,9,oTD,bSD,gg)){oZD.wxVkey=1
}
var c1D=_v()
_(hYD,c1D)
if(_oz(z,10,oTD,bSD,gg)){c1D.wxVkey=1
}
oZD.wxXCkey=1
c1D.wxXCkey=1
_(fWD,hYD)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,11,oTD,bSD,gg)){cXD.wxVkey=1
var o2D=_v()
_(cXD,o2D)
if(_oz(z,12,oTD,bSD,gg)){o2D.wxVkey=1
}
o2D.wxXCkey=1
}
cXD.wxXCkey=1
_(xUD,fWD)
return xUD
}
tQD.wxXCkey=2
_2z(z,5,eRD,e,s,gg,tQD,'item','index','{{ item.memberId }}')
var aPD=_v()
_(cJD,aPD)
if(_oz(z,13,e,s,gg)){aPD.wxVkey=1
var l3D=_n('view')
_rz(z,l3D,'class',14,e,s,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,15,e,s,gg)){a4D.wxVkey=1
}
var t5D=_v()
_(l3D,t5D)
if(_oz(z,16,e,s,gg)){t5D.wxVkey=1
}
a4D.wxXCkey=1
t5D.wxXCkey=1
_(aPD,l3D)
}
aPD.wxXCkey=1
}
var e6D=_n('van-toast')
_rz(z,e6D,'id',17,e,s,gg)
_(oHD,e6D)
cJD.wxXCkey=1
cJD.wxXCkey=3
fID.pop()
_(r,oHD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/view/activity/member/member.wxml'] = [$gwx8_XC_14, './cyq/view/activity/member/member.wxml'];else __wxAppCode__['cyq/view/activity/member/member.wxml'] = $gwx8_XC_14( './cyq/view/activity/member/member.wxml' );
	;__wxRoute = "cyq/view/activity/member/member";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/view/activity/member/member.js";define("cyq/view/activity/member/member.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=(i(require("../../../../service/user.js")),i(require("../../../requests/request.js"))),e=i(require("../../../lib/ui/toast/toast.js"));function i(t){return t&&t.__esModule?t:{default:t}}Page({data:{needLoginBackReload:!0,networkAwait:!0,networkFailed:!1,userinfo:!1,noneData:!1,isCreator:!1,pageNum:1,pageSize:20,listData:[],propData:{},loadingPageEnd:!1,loadingMoreVisible:!1,isDoingGetData:!1},onLoad:function(t){getApp().ah_stat().Event.stat("evt","show","autowx_carfriend_Regist_list_page_show");var a=this;this.getOpenerEventChannel().on("appendMemberFromDetail",(function(t){a.setData({propData:t}),a.init(a)}))},onShow:function(){getApp().ah_stat().pvBegin("autowx_home_Regist_list_page_pv")},onHide:function(){getApp().ah_stat().pvEnd("autowx_home_Regist_list_page_pv")},onUnload:function(){getApp().ah_stat().pvEnd("autowx_home_Regist_list_page_pv")},onReachBottom:function(){this.data.isDoingGetData||this.data.loadingPageEnd||(this.setData({loadingMoreVisible:!0,loadingPageEnd:!1}),this.init(this))},onPullDownRefresh:function(){this.setData({networkAwait:!0,networkFailed:!1,userinfo:!1,noneData:!1,isCreator:!1,pageNum:1,listData:[],loadingPageEnd:!1,loadingMoreVisible:!1,isDoingGetData:!1}),this.init(this),wx.stopPullDownRefresh()},init:function(t){if(t.getUserInfo(),t.data.userinfo){var a={data:{activityId:t.data.propData.id,uc_ticket:t.data.userinfo.data.session,state:t.data.propData.state,pageIndex:t.data.pageNum,pageSize:t.data.pageSize,_appid:"app"}};t.getMemeberData(a)}else t.setData({loadingMoreVisible:!1,noneData:!0,networkAwait:!1,networkFailed:!1})},loginBackReload:function(){this.getUserInfo(),this.init(this)},reloadData:function(){this.init(this)},getMemeberData:function(i){var n=this;if(!this.data.isDoingGetData){this.setData({isDoingGetData:!0});try{a.default.getActivityMemberById(i).then((function(a){if(0===a.returncode){var i=a.result,o=-1;i.list&&i.list.length||(n.data.listData.length?n.setData({loadingPageEnd:!0,loadingMoreVisible:!0}):n.setData({loadingMoreVisible:!1,noneData:!0,networkAwait:!1,networkFailed:!1})),i.list=i.list.map((function(t){return 1===t.role&&(o=t.memberId),t.createTime&&(t.createDate=t.createTime.slice(0,10),t.createHour=t.createTime.slice(11,16)),t})),o===n.data.userinfo.data.userid&&n.setData({isCreator:!0}),i.list.length<n.data.pageSize?n.setData({loadingPageEnd:!0,loadingMoreVisible:!0}):n.setData({pageNum:++n.data.pageNum,loadingMoreVisible:!1}),n.setData({listData:[].concat(t(n.data.listData),t(i.list)),networkAwait:!1,networkFailed:!1})}else n.data.listData.length?((0,e.default)("网络异常"),n.setData({loadingMoreVisible:!1,noneData:!1,networkAwait:!1,networkFailed:!1})):n.setData({loadingMoreVisible:!1,noneData:!0,networkAwait:!1,networkFailed:!1})}))}catch(t){this.setData({loadingMoreVisible:!1,noneData:!1,networkAwait:!1,networkFailed:!0})}finally{this.setData({isDoingGetData:!1})}}},getUserInfo:function(){var t=wx.getStorageSync("cachekey.userinfo");t?this.setData({userinfo:t}):this.setData({userinfo:!1})}});
},{isPage:true,isComponent:true,currentFile:'cyq/view/activity/member/member.js'});require("cyq/view/activity/member/member.js");$gwx8_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_15 || [];
function gz$gwx8_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_15=true;
var x=['./cyq/view/activity/success/success.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_15_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/view/activity/success/success.wxml'] = [$gwx8_XC_15, './cyq/view/activity/success/success.wxml'];else __wxAppCode__['cyq/view/activity/success/success.wxml'] = $gwx8_XC_15( './cyq/view/activity/success/success.wxml' );
	;__wxRoute = "cyq/view/activity/success/success";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/view/activity/success/success.js";define("cyq/view/activity/success/success.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../service/user.js"))&&t.__esModule?t:{default:t};Page({data:{isIphoneX:!1},onLoad:function(t){this.setData({isIphoneX:getApp().globalData.isIphoneX});var e=getCurrentPages();e[e.length-2].setData({needReload:!0})},onShow:function(){getApp().ah_stat().pvBegin("autowx_home_join_ok_activity_pv")},onHide:function(){getApp().ah_stat().pvEnd("autowx_home_join_ok_activity_pv")},onUnload:function(){getApp().ah_stat().pvEnd("autowx_home_join_ok_activity_pv")},redirectList:function(){e.default.getUser()?wx.navigateTo({url:"/cyq/view/activity/list/list",fail:function(){Toast("网络异常")}}):e.default.authorizelogin()}});
},{isPage:true,isComponent:true,currentFile:'cyq/view/activity/success/success.js'});require("cyq/view/activity/success/success.js");