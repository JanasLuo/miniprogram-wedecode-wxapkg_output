var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/daifu/daifu',{"navigationBarTitleText":"代付详情","usingComponents":{"dialog":"/pages/common-components/dialog/dialog","login-layer":"/pages/common-components/login-layer/login-layer","watermarker":"/pages/common-components/watermarker/index"},"componentPlaceholder":{"watermarker":"view","login-layer":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addTemplateDependencies("pages/daifu/daifu",["common/toast/toast"]);var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22 || [];
__WXML_GLOBAL__.ops_set.$gwx22=z;
__WXML_GLOBAL__.ops_init.$gwx22=true;
var nv_require=function(){var nnm={"p_./pages/daifu/tools.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/daifu/daifu.wxml']={};
f_['./pages/daifu/daifu.wxml']['priceModule'] =f_['./common/wxs/price.wxs'] || nv_require("p_./common/wxs/price.wxs");
f_['./pages/daifu/daifu.wxml']['priceModule']();
f_['./pages/daifu/daifu.wxml']['tools'] =f_['./pages/daifu/tools.wxs'] || nv_require("p_./pages/daifu/tools.wxs");
f_['./pages/daifu/daifu.wxml']['tools']();

f_['./pages/daifu/tools.wxs'] = nv_require("p_./pages/daifu/tools.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_timeCalaCache = ({nv_time:'0',nv_hour:'00',nv_minute:'00',nv_second:'00',});function nv_timeFormat(nv_time_sec){if (nv_time_sec == nv_timeCalaCache.nv_time){return(nv_timeCalaCache)};nv_timeCalaCache.nv_time = nv_time_sec;var nv_timeTemp = nv_parseInt(nv_time_sec);nv_timeCalaCache.nv_second = nv_timeTemp % 60 + '';if (nv_timeCalaCache.nv_second.nv_length < 2)nv_timeCalaCache.nv_second = '0' + nv_timeCalaCache.nv_second;;nv_timeTemp = nv_parseInt(nv_timeTemp / 60);nv_timeCalaCache.nv_minute = nv_timeTemp % 60 + '';if (nv_timeCalaCache.nv_minute.nv_length < 2)nv_timeCalaCache.nv_minute = '0' + nv_timeCalaCache.nv_minute;;nv_timeTemp = nv_parseInt(nv_timeTemp / 60);nv_timeCalaCache.nv_hour = nv_timeTemp + '';if (nv_timeCalaCache.nv_hour.nv_length < 2)nv_timeCalaCache.nv_hour = '0' + nv_timeCalaCache.nv_hour;;return(nv_timeCalaCache)};nv_module.nv_exports = ({nv_timeFormat:nv_timeFormat,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx22();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/daifu/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/daifu/');$gwx22_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_0 || [];
function gz$gwx22_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'pageState']],[1,'loading']])
Z([3,'xloading full_page'])
Z([[2,'=='],[[7],[3,'pageState']],[1,'error']])
Z([3,'refresh'])
Z([3,'error_retry full_page'])
Z([a,[[7],[3,'loadErrorMsg']]])
Z([a,[[7],[3,'loadErrorBtn']]])
Z([[7],[3,'showNormalPage']])
Z([3,'wrap'])
Z([[10],[[7],[3,'owner']]])
Z([3,'head'])
Z([[9],[[9],[[9],[[8],'orderStatus',[[7],[3,'orderStatus']]],[[8],'totalAmount',[[7],[3,'totalAmount']]]],[[8],'remainingTime',[[7],[3,'remainingTime']]]],[[8],'countDownShow',[[7],[3,'countDownShow']]]])
Z([3,'payResult'])
Z([[9],[[8],'orderStatus',[[7],[3,'orderStatus']]],[[8],'followerList',[[7],[3,'followerList']]]])
Z([3,'tips'])
Z([[9],[[9],[[9],[[9],[[8],'totalNum',[[7],[3,'totalNum']]],[[8],'totalYunfei',[[7],[3,'totalYunfei']]]],[[8],'products',[[7],[3,'products']]]],[[8],'role',[[7],[3,'role']]]],[[8],'orderStatus',[[7],[3,'orderStatus']]]])
Z([3,'products'])
Z([[10],[[7],[3,'recvInfo']]])
Z([3,'recvInfo'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'totalAmount',[[7],[3,'totalAmount']]],[[8],'totalYunfei',[[7],[3,'totalYunfei']]]],[[8],'offPricetax',[[7],[3,'offPricetax']]]],[[8],'circularPackingtax',[[7],[3,'circularPackingtax']]]],[[8],'price',[[7],[3,'price']]]],[[8],'usedBalance',[[7],[3,'usedBalance']]]],[[8],'promotedAmount',[[7],[3,'promotedAmount']]]],[[8],'discountInfoList',[[7],[3,'discountInfoList']]]],[[8],'role',[[7],[3,'role']]]],[[8],'orderStatus',[[7],[3,'orderStatus']]]],[[8],'btnTap',[1,'footerBtnTap']]],[[8],'type',[1,'checkOrder']]])
Z([3,'priceInfo'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'role']],[1,'2']],[[2,'=='],[[7],[3,'orderStatus']],[1,'1']]])
Z([3,'footerBtnTap'])
Z([3,'footer_btn wx_pay'])
Z([3,'wxPay'])
Z([3,'微信支付'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'role']],[1,'1']],[[2,'||'],[[2,'=='],[[7],[3,'orderStatus']],[1,'2']],[[2,'=='],[[7],[3,'orderStatus']],[1,'3']]]])
Z(z[22])
Z([3,'footer_btn check_order'])
Z([3,'checkOrder'])
Z([3,'查看订单详情'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'role']],[1,'2']],[[2,'||'],[[2,'=='],[[7],[3,'orderStatus']],[1,'2']],[[2,'=='],[[7],[3,'orderStatus']],[1,'3']]]])
Z(z[22])
Z([3,'footer_btn go_to_jd'])
Z([3,'goToJd'])
Z([a,[[2,'?:'],[[7],[3,'isJxEnv']],[1,'逛逛京喜'],[1,'逛逛京东']]])
Z(z[10])
Z(z[10])
Z([3,'info'])
Z([[7],[3,'logo']])
Z([a,[[7],[3,'nickname']]])
Z([3,'发给朋友的代付邀请'])
Z([3,'voucher'])
Z(z[12])
Z([3,'pay_result'])
Z([3,'content'])
Z([3,'status'])
Z([a,[3,'background-color: '],[[2,'?:'],[[2,'=='],[[7],[3,'orderStatus']],[1,'1']],[1,'#E93B3D'],[[2,'?:'],[[2,'=='],[[7],[3,'orderStatus']],[1,'2']],[1,'rgba(233,59,61,0.30)'],[1,'#999999']]]])
Z([3,'text'])
Z([a,[[2,'?:'],[[2,'=='],[[7],[3,'orderStatus']],[1,'1']],[1,'需付款'],[[2,'?:'],[[2,'=='],[[7],[3,'orderStatus']],[1,'2']],[1,'已付款'],[1,'已取消']]]])
Z([3,'voucher1'])
Z([3,'price_info'])
Z([[2,'||'],[[2,'=='],[[7],[3,'orderStatus']],[1,'2']],[[2,'=='],[[7],[3,'orderStatus']],[1,'3']]])
Z([[2,'?:'],[[2,'=='],[[7],[3,'orderStatus']],[1,'2']],[1,'rgba(233,59,61,0.30)'],[1,'#999']])
Z([3,'15'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'orderStatus']],[1,'2']],[1,'success'],[1,'clear']])
Z([a,[3,'margin-left: '],[[2,'?:'],[[2,'&&'],[[2,'!='],[[7],[3,'orderStatus']],[1,'2']],[[2,'!='],[[7],[3,'orderStatus']],[1,'3']]],[1,''],[1,'10px']]])
Z([a,[3,'￥'],[[7],[3,'totalAmount']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'countDownShow']],[[7],[3,'remainingTime']]],[[2,'=='],[[7],[3,'orderStatus']],[1,'1']]])
Z([3,'count_down'])
Z([3,'剩余支付时间'])
Z([3,'time'])
Z([a,[[6],[[12],[[6],[[7],[3,'tools']],[3,'timeFormat']],[[5],[[7],[3,'remainingTime']]]],[3,'hour']]])
Z([3,':'])
Z([a,[[6],[[12],[[6],[[7],[3,'tools']],[3,'timeFormat']],[[5],[[7],[3,'remainingTime']]]],[3,'minute']]])
Z(z[63])
Z([a,[[6],[[12],[[6],[[7],[3,'tools']],[3,'timeFormat']],[[5],[[7],[3,'remainingTime']]]],[3,'second']]])
Z(z[14])
Z([[2,'!='],[[7],[3,'orderStatus']],[1,'2']])
Z([3,'rules'])
Z([3,'title'])
Z([3,'好友代付说明'])
Z(z[45])
Z([3,'1、如果订单申请退款，已支付金额将原路退还代付人；'])
Z([3,'font-weight:bold;color:red'])
Z([3,'2、付款前请您务必和好友再次确认，避免遇到诈骗行为；'])
Z([3,'3、系统自动校验您的订单是否已完成付款；如重复支付，系统将于次日自动退款，有疑问请联系京东客服。'])
Z([[2,'&&'],[[7],[3,'followerList']],[[2,'>'],[[6],[[7],[3,'followerList']],[3,'length']],[1,0]]])
Z([3,'daifu_info'])
Z(z[70])
Z(z[48])
Z([3,'代付人'])
Z(z[38])
Z([[7],[3,'followerList']])
Z([3,'index'])
Z([3,'item'])
Z([3,'main'])
Z([[6],[[7],[3,'item']],[3,'followerLogo']])
Z([3,'prop'])
Z([3,'代付人：'])
Z([3,'var'])
Z([a,[[6],[[7],[3,'item']],[3,'followerNickname']]])
Z([3,'代付时间：'])
Z(z[90])
Z([a,[[6],[[7],[3,'item']],[3,'payTime']]])
Z([3,'warn'])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,'1']],[1,'代付成功！'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,'2']],[1,'下手晚了，已退款.'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,'3']],[1,'已退款，详情可咨询好友'],[1,'']]]]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,'2']])
Z([3,'tip'])
Z([3,'没能帮到，下次缺钱记得先找我哦！'])
Z(z[16])
Z(z[16])
Z([3,'header'])
Z([3,'left'])
Z([3,'商品信息'])
Z([3,'right'])
Z([3,'num'])
Z([a,[3,'共'],[[7],[3,'totalNum']],[3,'件']])
Z([[2,'&&'],[[7],[3,'totalYunfei']],[[2,'!='],[[7],[3,'totalYunfei']],[1,'0.00']]])
Z([3,'price'])
Z([a,[3,'运费￥'],[[7],[3,'totalYunfei']]])
Z(z[45])
Z([[7],[3,'products']])
Z(z[84])
Z(z[85])
Z([[6],[[7],[3,'item']],[3,'imgPath']])
Z(z[38])
Z([3,'prop line2'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'baseinfo'])
Z(z[109])
Z([a,z[57][1],[[6],[[7],[3,'item']],[3,'price']]])
Z([a,[3,'x'],[[6],[[7],[3,'item']],[3,'num']]])
Z(z[18])
Z([3,'recv_info'])
Z(z[85])
Z(z[103])
Z([3,'收货地址：'])
Z(z[105])
Z([a,[[7],[3,'address']]])
Z(z[85])
Z(z[103])
Z([3,'收货人：'])
Z(z[105])
Z([a,[[7],[3,'userName']],[3,' '],[[7],[3,'mobile']]])
Z(z[20])
Z([3,'price_detail_info'])
Z([a,[3,'padding-bottom: '],[[2,'?:'],[[2,'&&'],[[2,'=='],[[7],[3,'role']],[1,'1']],[[2,'=='],[[7],[3,'orderStatus']],[1,'1']]],[1,''],[1,'46px;']]])
Z([[9],[[8],'text',[1,'商品总额']],[[8],'price',[[7],[3,'price']]]])
Z([3,'priceItem'])
Z([[2,'!='],[[7],[3,'promotedAmount']],[1,'0.00']])
Z([[9],[[9],[[8],'text',[1,'返现']],[[8],'price',[[7],[3,'promotedAmount']]]],[[8],'sign',[1,'-']]])
Z(z[139])
Z([[9],[[9],[[8],'text',[1,'运费']],[[8],'price',[[7],[3,'totalYunfei']]]],[[8],'sign',[1,'+']]])
Z(z[139])
Z([[2,'!='],[[7],[3,'offPricetax']],[1,'0.00']])
Z([[9],[[9],[[8],'text',[1,'税费']],[[8],'price',[[7],[3,'offPricetax']]]],[[8],'sign',[1,'+']]])
Z(z[139])
Z([[2,'!='],[[7],[3,'circularPackingtax']],[1,'0.00']])
Z([[9],[[9],[[8],'text',[1,'循环包装费']],[[8],'price',[[7],[3,'circularPackingtax']]]],[[8],'sign',[1,'+']]])
Z(z[139])
Z([[7],[3,'discountInfoList']])
Z(z[84])
Z([[9],[[9],[[8],'text',[[6],[[7],[3,'item']],[3,'dctType']]],[[8],'price',[[6],[[7],[3,'item']],[3,'dctAmount']]]],[[8],'sign',[1,'-']]])
Z(z[139])
Z([[2,'!='],[[7],[3,'usedBalance']],[1,'0.00']])
Z([[9],[[9],[[8],'text',[1,'余额']],[[8],'price',[[7],[3,'usedBalance']]]],[[8],'sign',[1,'-']]])
Z(z[139])
Z([3,'total_price'])
Z([3,'实付金额：'])
Z(z[109])
Z([a,z[57][1],z[57][2]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'role']],[1,'1']],[[2,'=='],[[7],[3,'orderStatus']],[1,'1']]])
Z([3,'daifu'])
Z([3,'share'])
Z([3,'转给朋友求代付'])
Z([[7],[3,'btnTap']])
Z([3,'check_order'])
Z([[7],[3,'type']])
Z(z[30])
Z(z[139])
Z([3,'price_item'])
Z([a,[[7],[3,'text']]])
Z(z[109])
Z([[7],[3,'sign']])
Z([a,[[7],[3,'sign']]])
Z([a,z[57][1],[[7],[3,'price']]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[7],[3,'loginLayerData']])
Z([[7],[3,'waterMarkPin']])
Z(z[180])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_0=true;
var x=['./pages/daifu/daifu.wxml','../../common/toast/toast.wxml'];d_[x[0]]={}
d_[x[0]]["head"]=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var b=x[0]+':head'
r.wxVkey=b
gg.f=$gdc(f_["./pages/daifu/daifu.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',37,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',38,e,s,gg)
var oD=_n('image')
_rz(z,oD,'src',39,e,s,gg)
_(xC,oD)
var fE=_n('text')
var cF=_oz(z,40,e,s,gg)
_(fE,cF)
_(xC,fE)
var hG=_n('text')
var oH=_oz(z,41,e,s,gg)
_(hG,oH)
_(xC,hG)
_(oB,xC)
var cI=_n('view')
_rz(z,cI,'class',42,e,s,gg)
_(oB,cI)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["payResult"]=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var b=x[0]+':payResult'
r.wxVkey=b
gg.f=$gdc(f_["./pages/daifu/daifu.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',44,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',45,e,s,gg)
var fE=_mz(z,'view',['class',46,'style',1],[],e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',48,e,s,gg)
var hG=_oz(z,49,e,s,gg)
_(cF,hG)
_(fE,cF)
var oH=_n('view')
_rz(z,oH,'class',50,e,s,gg)
_(fE,oH)
_(oD,fE)
var cI=_n('view')
_rz(z,cI,'class',51,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,52,e,s,gg)){oJ.wxVkey=1
var lK=_mz(z,'icon',['color',53,'size',1,'type',2],[],e,s,gg)
_(oJ,lK)
}
var aL=_n('text')
_rz(z,aL,'style',56,e,s,gg)
var tM=_oz(z,57,e,s,gg)
_(aL,tM)
_(cI,aL)
oJ.wxXCkey=1
_(oD,cI)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,58,e,s,gg)){xC.wxVkey=1
var eN=_n('view')
_rz(z,eN,'class',59,e,s,gg)
var bO=_n('text')
var oP=_oz(z,60,e,s,gg)
_(bO,oP)
_(eN,bO)
var xQ=_n('view')
_rz(z,xQ,'class',61,e,s,gg)
var oR=_n('view')
var fS=_oz(z,62,e,s,gg)
_(oR,fS)
_(xQ,oR)
var cT=_oz(z,63,e,s,gg)
_(xQ,cT)
var hU=_n('view')
var oV=_oz(z,64,e,s,gg)
_(hU,oV)
_(xQ,hU)
var cW=_oz(z,65,e,s,gg)
_(xQ,cW)
var oX=_n('view')
var lY=_oz(z,66,e,s,gg)
_(oX,lY)
_(xQ,oX)
_(eN,xQ)
_(xC,eN)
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
d_[x[0]]["tips"]=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var b=x[0]+':tips'
r.wxVkey=b
gg.f=$gdc(f_["./pages/daifu/daifu.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,68,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',69,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',70,e,s,gg)
var fE=_oz(z,71,e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_n('view')
_rz(z,cF,'class',72,e,s,gg)
var hG=_n('view')
var oH=_oz(z,73,e,s,gg)
_(hG,oH)
_(cF,hG)
var cI=_n('view')
_rz(z,cI,'style',74,e,s,gg)
var oJ=_oz(z,75,e,s,gg)
_(cI,oJ)
_(cF,cI)
var lK=_n('view')
var aL=_oz(z,76,e,s,gg)
_(lK,aL)
_(cF,lK)
_(xC,cF)
_(oB,xC)
}
else if(_oz(z,77,e,s,gg)){oB.wxVkey=2
var tM=_n('view')
_rz(z,tM,'class',78,e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',79,e,s,gg)
var bO=_n('view')
_rz(z,bO,'class',80,e,s,gg)
var oP=_oz(z,81,e,s,gg)
_(bO,oP)
_(eN,bO)
_(tM,eN)
var xQ=_n('view')
_rz(z,xQ,'class',82,e,s,gg)
var oR=_v()
_(xQ,oR)
var fS=function(hU,cT,oV,gg){
var oX=_n('view')
_rz(z,oX,'class',85,hU,cT,gg)
var aZ=_n('view')
_rz(z,aZ,'class',86,hU,cT,gg)
var t1=_n('image')
_rz(z,t1,'src',87,hU,cT,gg)
_(aZ,t1)
var e2=_n('view')
_rz(z,e2,'class',88,hU,cT,gg)
var b3=_n('view')
var o4=_oz(z,89,hU,cT,gg)
_(b3,o4)
var x5=_n('text')
_rz(z,x5,'class',90,hU,cT,gg)
var o6=_oz(z,91,hU,cT,gg)
_(x5,o6)
_(b3,x5)
_(e2,b3)
var f7=_n('view')
var c8=_oz(z,92,hU,cT,gg)
_(f7,c8)
var h9=_n('text')
_rz(z,h9,'class',93,hU,cT,gg)
var o0=_oz(z,94,hU,cT,gg)
_(h9,o0)
_(f7,h9)
_(e2,f7)
var cAB=_n('view')
_rz(z,cAB,'class',95,hU,cT,gg)
var oBB=_oz(z,96,hU,cT,gg)
_(cAB,oBB)
_(e2,cAB)
_(aZ,e2)
_(oX,aZ)
var lY=_v()
_(oX,lY)
if(_oz(z,97,hU,cT,gg)){lY.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',98,hU,cT,gg)
var aDB=_oz(z,99,hU,cT,gg)
_(lCB,aDB)
_(lY,lCB)
}
lY.wxXCkey=1
_(oV,oX)
return oV
}
oR.wxXCkey=2
_2z(z,83,fS,e,s,gg,oR,'item','index','index')
_(tM,xQ)
_(oB,tM)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["products"]=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var b=x[0]+':products'
r.wxVkey=b
gg.f=$gdc(f_["./pages/daifu/daifu.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',101,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',102,e,s,gg)
var oD=_n('text')
_rz(z,oD,'class',103,e,s,gg)
var fE=_oz(z,104,e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_n('view')
_rz(z,cF,'class',105,e,s,gg)
var oH=_n('text')
_rz(z,oH,'class',106,e,s,gg)
var cI=_oz(z,107,e,s,gg)
_(oH,cI)
_(cF,oH)
var hG=_v()
_(cF,hG)
if(_oz(z,108,e,s,gg)){hG.wxVkey=1
var oJ=_n('text')
_rz(z,oJ,'class',109,e,s,gg)
var lK=_oz(z,110,e,s,gg)
_(oJ,lK)
_(hG,oJ)
}
hG.wxXCkey=1
_(xC,cF)
_(oB,xC)
var aL=_n('view')
_rz(z,aL,'class',111,e,s,gg)
var tM=_v()
_(aL,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_n('view')
_rz(z,fS,'class',114,oP,bO,gg)
var cT=_n('image')
_rz(z,cT,'src',115,oP,bO,gg)
_(fS,cT)
var hU=_n('view')
_rz(z,hU,'class',116,oP,bO,gg)
var oV=_n('view')
_rz(z,oV,'class',117,oP,bO,gg)
var cW=_oz(z,118,oP,bO,gg)
_(oV,cW)
_(hU,oV)
var oX=_n('view')
_rz(z,oX,'class',119,oP,bO,gg)
var lY=_n('text')
_rz(z,lY,'class',120,oP,bO,gg)
var aZ=_oz(z,121,oP,bO,gg)
_(lY,aZ)
_(oX,lY)
var t1=_n('text')
var e2=_oz(z,122,oP,bO,gg)
_(t1,e2)
_(oX,t1)
_(hU,oX)
_(fS,hU)
_(xQ,fS)
return xQ
}
tM.wxXCkey=2
_2z(z,112,eN,e,s,gg,tM,'item','index','index')
_(oB,aL)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["recvInfo"]=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var b=x[0]+':recvInfo'
r.wxVkey=b
gg.f=$gdc(f_["./pages/daifu/daifu.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',124,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',125,e,s,gg)
var oD=_n('text')
_rz(z,oD,'class',126,e,s,gg)
var fE=_oz(z,127,e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_n('text')
_rz(z,cF,'class',128,e,s,gg)
var hG=_oz(z,129,e,s,gg)
_(cF,hG)
_(xC,cF)
_(oB,xC)
var oH=_n('view')
_rz(z,oH,'class',130,e,s,gg)
var cI=_n('text')
_rz(z,cI,'class',131,e,s,gg)
var oJ=_oz(z,132,e,s,gg)
_(cI,oJ)
_(oH,cI)
var lK=_n('text')
_rz(z,lK,'class',133,e,s,gg)
var aL=_oz(z,134,e,s,gg)
_(lK,aL)
_(oH,lK)
_(oB,oH)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["priceInfo"]=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var b=x[0]+':priceInfo'
r.wxVkey=b
gg.f=$gdc(f_["./pages/daifu/daifu.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',136,'style',1],[],e,s,gg)
var oH=_v()
_(oB,oH)
var cI=_oz(z,139,e,s,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,138,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],125,16)
var xC=_v()
_(oB,xC)
if(_oz(z,140,e,s,gg)){xC.wxVkey=1
var aL=_v()
_(xC,aL)
var tM=_oz(z,142,e,s,gg)
var eN=_gd(x[0],tM,e_,d_)
if(eN){
var bO=_1z(z,141,e,s,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[0],126,16)
}
var oP=_v()
_(oB,oP)
var xQ=_oz(z,144,e,s,gg)
var oR=_gd(x[0],xQ,e_,d_)
if(oR){
var fS=_1z(z,143,e,s,gg) || {}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[0],127,16)
var oD=_v()
_(oB,oD)
if(_oz(z,145,e,s,gg)){oD.wxVkey=1
var cT=_v()
_(oD,cT)
var hU=_oz(z,147,e,s,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW=_1z(z,146,e,s,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],128,22)
}
var fE=_v()
_(oB,fE)
if(_oz(z,148,e,s,gg)){fE.wxVkey=1
var oX=_v()
_(fE,oX)
var lY=_oz(z,150,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,149,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],129,22)
}
var e2=_v()
_(oB,e2)
var b3=function(x5,o4,o6,gg){
var c8=_v()
_(o6,c8)
var h9=_oz(z,154,x5,o4,gg)
var o0=_gd(x[0],h9,e_,d_)
if(o0){
var cAB=_1z(z,153,x5,o4,gg) || {}
var cur_globalf=gg.f
c8.wxXCkey=3
o0(cAB,cAB,c8,gg)
gg.f=cur_globalf
}
else _w(h9,x[0],130,16)
return o6
}
e2.wxXCkey=2
_2z(z,151,b3,e,s,gg,e2,'item','index','index')
var cF=_v()
_(oB,cF)
if(_oz(z,155,e,s,gg)){cF.wxVkey=1
var oBB=_v()
_(cF,oBB)
var lCB=_oz(z,157,e,s,gg)
var aDB=_gd(x[0],lCB,e_,d_)
if(aDB){
var tEB=_1z(z,156,e,s,gg) || {}
var cur_globalf=gg.f
oBB.wxXCkey=3
aDB(tEB,tEB,oBB,gg)
gg.f=cur_globalf
}
else _w(lCB,x[0],131,16)
}
var eFB=_n('view')
_rz(z,eFB,'class',158,e,s,gg)
var bGB=_oz(z,159,e,s,gg)
_(eFB,bGB)
var oHB=_n('text')
_rz(z,oHB,'class',160,e,s,gg)
var xIB=_oz(z,161,e,s,gg)
_(oHB,xIB)
_(eFB,oHB)
_(oB,eFB)
var hG=_v()
_(oB,hG)
if(_oz(z,162,e,s,gg)){hG.wxVkey=1
var oJB=_mz(z,'button',['class',163,'openType',1],[],e,s,gg)
var fKB=_oz(z,165,e,s,gg)
_(oJB,fKB)
_(hG,oJB)
var cLB=_mz(z,'button',['bindtap',166,'class',1,'data-type',2],[],e,s,gg)
var hMB=_oz(z,169,e,s,gg)
_(cLB,hMB)
_(hG,cLB)
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["priceItem"]=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var b=x[0]+':priceItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/daifu/daifu.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',171,e,s,gg)
var xC=_n('text')
var oD=_oz(z,172,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('text')
_rz(z,fE,'class',173,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,174,e,s,gg)){cF.wxVkey=1
var hG=_n('text')
var oH=_oz(z,175,e,s,gg)
_(hG,oH)
_(cF,hG)
}
var cI=_oz(z,176,e,s,gg)
_(fE,cI)
cF.wxXCkey=1
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',1,e,s,gg)
_(xC,hG)
}
var oD=_v()
_(r,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
var oH=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var cI=_n('text')
var oJ=_oz(z,5,e,s,gg)
_(cI,oJ)
_(oH,cI)
var lK=_n('button')
var aL=_oz(z,6,e,s,gg)
_(lK,aL)
_(oH,lK)
_(oD,oH)
}
var fE=_v()
_(r,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',8,e,s,gg)
var xQ=_v()
_(tM,xQ)
var oR=_oz(z,10,e,s,gg)
var fS=_gd(x[0],oR,e_,d_)
if(fS){
var cT=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[0],13,15)
var hU=_v()
_(tM,hU)
var oV=_oz(z,12,e,s,gg)
var cW=_gd(x[0],oV,e_,d_)
if(cW){
var oX=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[0],14,15)
var lY=_v()
_(tM,lY)
var aZ=_oz(z,14,e,s,gg)
var t1=_gd(x[0],aZ,e_,d_)
if(t1){
var e2=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[0],15,15)
var b3=_v()
_(tM,b3)
var o4=_oz(z,16,e,s,gg)
var x5=_gd(x[0],o4,e_,d_)
if(x5){
var o6=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
b3.wxXCkey=3
x5(o6,o6,b3,gg)
gg.f=cur_globalf
}
else _w(o4,x[0],16,15)
var f7=_v()
_(tM,f7)
var c8=_oz(z,18,e,s,gg)
var h9=_gd(x[0],c8,e_,d_)
if(h9){
var o0=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[0],17,15)
var cAB=_v()
_(tM,cAB)
var oBB=_oz(z,20,e,s,gg)
var lCB=_gd(x[0],oBB,e_,d_)
if(lCB){
var aDB=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
cAB.wxXCkey=3
lCB(aDB,aDB,cAB,gg)
gg.f=cur_globalf
}
else _w(oBB,x[0],18,15)
var eN=_v()
_(tM,eN)
if(_oz(z,21,e,s,gg)){eN.wxVkey=1
var tEB=_mz(z,'button',['bindtap',22,'class',1,'data-type',2],[],e,s,gg)
var eFB=_oz(z,25,e,s,gg)
_(tEB,eFB)
_(eN,tEB)
}
var bO=_v()
_(tM,bO)
if(_oz(z,26,e,s,gg)){bO.wxVkey=1
var bGB=_mz(z,'button',['bindtap',27,'class',1,'data-type',2],[],e,s,gg)
var oHB=_oz(z,30,e,s,gg)
_(bGB,oHB)
_(bO,bGB)
}
var oP=_v()
_(tM,oP)
if(_oz(z,31,e,s,gg)){oP.wxVkey=1
var xIB=_mz(z,'button',['bindtap',32,'class',1,'data-type',2],[],e,s,gg)
var oJB=_oz(z,35,e,s,gg)
_(xIB,oJB)
_(oP,xIB)
}
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
_(fE,tM)
}
var fKB=_v()
_(r,fKB)
var cLB=_oz(z,178,e,s,gg)
var hMB=_gd(x[0],cLB,e_,d_)
if(hMB){
var oNB=_1z(z,177,e,s,gg) || {}
var cur_globalf=gg.f
fKB.wxXCkey=3
hMB(oNB,oNB,fKB,gg)
gg.f=cur_globalf
}
else _w(cLB,x[0],147,14)
var cOB=_n('login-layer')
_rz(z,cOB,'loginLayerData',179,e,s,gg)
_(r,cOB)
var cF=_v()
_(r,cF)
if(_oz(z,180,e,s,gg)){cF.wxVkey=1
var oPB=_n('watermarker')
_rz(z,oPB,'text',181,e,s,gg)
_(cF,oPB)
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/daifu/daifu.wxml'] = [$gwx22_XC_0, './pages/daifu/daifu.wxml'];else __wxAppCode__['pages/daifu/daifu.wxml'] = $gwx22_XC_0( './pages/daifu/daifu.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/daifu/daifu.wxss'] = setCssToHead([".",[1],"wrap{position:relative}\n.",[1],"wrap .",[1],"head{position:relative;width:100%;height:70px;background-color:#e93b3d}\n.",[1],"wrap .",[1],"head .",[1],"info{position:relative;width:100%;height:100%;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"wrap .",[1],"head .",[1],"info wx-image{width:40px;height:40px;border-radius:20px;margin-left:20px}\n.",[1],"wrap .",[1],"head .",[1],"info wx-text{font-size:14px;color:#fff;margin-left:10px}\n.",[1],"wrap .",[1],"head .",[1],"voucher{position:absolute;top:67px;left:0;height:6px;overflow:hidden;width:100%;z-index:1}\n.",[1],"wrap .",[1],"head .",[1],"voucher:after{position:absolute;box-sizing:border-box;left:4px;bottom:0;content:\x22• • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •\x22;line-height:10px;height:7px;color:#f8fbfb;font-size:18px;overflow:hidden;z-index:1}\n.",[1],"wrap .",[1],"pay_result{width:100%;height:122px;background-color:#fff;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"wrap .",[1],"pay_result,.",[1],"wrap .",[1],"pay_result .",[1],"content{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"wrap .",[1],"pay_result .",[1],"content{width:150px;border:1px solid #ddd;border-radius:2px}\n.",[1],"wrap .",[1],"pay_result .",[1],"content .",[1],"status{width:100%;height:42px;position:relative}\n.",[1],"wrap .",[1],"pay_result .",[1],"content .",[1],"status .",[1],"text{height:100%;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;font-size:14px;color:#fff}\n.",[1],"wrap .",[1],"pay_result .",[1],"content .",[1],"status .",[1],"voucher1{position:absolute;top:39px;left:0;height:6px;overflow:hidden;width:100%;z-index:1}\n.",[1],"wrap .",[1],"pay_result .",[1],"content .",[1],"status .",[1],"voucher1:after{position:absolute;box-sizing:border-box;left:4px;bottom:0;content:\x22• • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •\x22;line-height:10px;height:7px;color:#f8fbfb;font-size:18px;overflow:hidden;z-index:1}\n.",[1],"wrap .",[1],"pay_result .",[1],"content .",[1],"price_info{width:100%;height:40px;position:relative;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"wrap .",[1],"pay_result .",[1],"content .",[1],"price_info wx-text{color:#333;font-size:14px}\n.",[1],"wrap .",[1],"pay_result .",[1],"count_down{margin-top:14px;text-align:center;line-height:1.4em;font-size:12px}\n.",[1],"wrap .",[1],"pay_result .",[1],"count_down .",[1],"time{display:inline-block;margin-left:3px;color:#e93b3d;font-weight:900}\n.",[1],"wrap .",[1],"pay_result .",[1],"count_down .",[1],"time wx-view{display:inline-block;width:1.6em;margin:0 2px;color:#fff;letter-spacing:0;background:#e93b3d;box-shadow:0 4px 8px 0 rgba(0,0,0,.05);border-radius:4px}\n.",[1],"wrap .",[1],"rules{background-color:#fff;padding:0 10px 10px;width:100%;box-sizing:border-box}\n.",[1],"wrap .",[1],"rules .",[1],"title{height:20px;line-height:20px;width:100%;position:relative;color:#999;font-size:14px}\n.",[1],"wrap .",[1],"rules .",[1],"content wx-view{color:#999;font-size:12px;line-height:18px;text-align:left}\n.",[1],"wrap .",[1],"daifu_info{background-color:#fff;width:100%;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;position:relative}\n.",[1],"wrap .",[1],"daifu_info:before{content:\x22\x22;position:absolute;pointer-events:none;height:1px;top:0;left:0;right:0;background-color:#3985ff;z-index:1}\n.",[1],"wrap .",[1],"daifu_info .",[1],"title{height:25px;width:100%;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"wrap .",[1],"daifu_info .",[1],"title .",[1],"text{height:25px;line-height:25px;border-radius:0 0 4px 4px;width:100px;text-align:center;background-color:#3985ff;color:#fff;font-size:14px}\n.",[1],"wrap .",[1],"daifu_info .",[1],"info{position:relative;margin-top:10px;padding-bottom:10px}\n.",[1],"wrap .",[1],"daifu_info .",[1],"info .",[1],"item{position:relative;padding:10px 10px 0;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;overflow:hidden}\n.",[1],"wrap .",[1],"daifu_info .",[1],"info .",[1],"item .",[1],"main{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"wrap .",[1],"daifu_info .",[1],"info .",[1],"item .",[1],"main wx-image{width:40px;height:40px;border-radius:20px}\n.",[1],"wrap .",[1],"daifu_info .",[1],"info .",[1],"item .",[1],"main .",[1],"prop{margin-left:10px}\n.",[1],"wrap .",[1],"daifu_info .",[1],"info .",[1],"item .",[1],"main .",[1],"prop wx-view{color:#999;font-size:12px}\n.",[1],"wrap .",[1],"daifu_info .",[1],"info .",[1],"item .",[1],"main .",[1],"prop .",[1],"warn{color:#e93b3d}\n.",[1],"wrap .",[1],"daifu_info .",[1],"info .",[1],"item .",[1],"main .",[1],"prop .",[1],"var{color:#151515}\n.",[1],"wrap .",[1],"daifu_info .",[1],"info .",[1],"item .",[1],"tip{-webkit-flex:1;flex:1;margin-left:50px;margin-top:3px;background-color:#f7f7f7;color:#999;font-size:12px;height:36px;line-height:36px;padding-left:10px;box-sizing:border-box}\n.",[1],"wrap .",[1],"products{margin-top:15px;background-color:#fff;position:relative}\n.",[1],"wrap .",[1],"products .",[1],"header{position:relative;width:100%;box-sizing:border-box;height:44px;line-height:44px;padding:0 10px;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"wrap .",[1],"products .",[1],"header .",[1],"left{font-size:16px;color:#333}\n.",[1],"wrap .",[1],"products .",[1],"header .",[1],"right{font-size:12px;color:#999}\n.",[1],"wrap .",[1],"products .",[1],"header .",[1],"right .",[1],"num{margin-right:5px}\n.",[1],"wrap .",[1],"products .",[1],"header .",[1],"right .",[1],"price{color:#e93b3d}\n.",[1],"wrap .",[1],"products .",[1],"header:after{content:\x22\x22;pointer-events:none;position:absolute;background-color:#e5e5e5;height:1px;left:0;right:0;bottom:0;z-index:1}\n.",[1],"wrap .",[1],"products .",[1],"content{box-sizing:border-box}\n.",[1],"wrap .",[1],"products .",[1],"content .",[1],"item{padding:10px;height:75px;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"wrap .",[1],"products .",[1],"content .",[1],"item wx-image{width:75px;height:75px}\n.",[1],"wrap .",[1],"products .",[1],"content .",[1],"item .",[1],"info{margin-left:10px;-webkit-flex:1;flex:1;width:0;position:relative}\n.",[1],"wrap .",[1],"products .",[1],"content .",[1],"item .",[1],"info .",[1],"prop{font-size:14px;color:#333;line-height:21px;font-weight:700}\n.",[1],"wrap .",[1],"products .",[1],"content .",[1],"item .",[1],"info .",[1],"baseinfo{width:100%;height:24px;margin-top:5px;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;-webkit-align-items:center;align-items:center}\n.",[1],"wrap .",[1],"products .",[1],"content .",[1],"item .",[1],"info .",[1],"baseinfo wx-text{color:#999;font-size:12px}\n.",[1],"wrap .",[1],"products .",[1],"content .",[1],"item .",[1],"info .",[1],"baseinfo .",[1],"price{color:#e93b3d}\n.",[1],"wrap .",[1],"products .",[1],"content .",[1],"item .",[1],"info:after{content:\x22\x22;pointer-events:none;position:absolute;background-color:#e5e5e5;height:1px;left:0;right:0;bottom:0;z-index:1}\n.",[1],"wrap .",[1],"recv_info{margin-top:15px;background-color:#fff;padding:10px}\n.",[1],"wrap .",[1],"recv_info .",[1],"item{height:21px;line-height:21px;width:100%;font-size:14px;color:#999;display:table-row}\n.",[1],"wrap .",[1],"recv_info .",[1],"item wx-text{display:table-cell;text-align:left;vertical-align:top}\n.",[1],"wrap .",[1],"recv_info .",[1],"item .",[1],"left{white-space:nowrap}\n.",[1],"wrap .",[1],"recv_info .",[1],"item .",[1],"right{color:#151515;word-wrap:break-word;word-break:break-all}\n.",[1],"wrap .",[1],"price_detail_info{position:relative;margin-top:15px;background-color:#fff;padding:10px}\n.",[1],"wrap .",[1],"price_detail_info .",[1],"price_item{display:-webkit-flex;display:flex;height:21px;line-height:21px;color:#333;-webkit-justify-content:space-between;justify-content:space-between;-webkit-align-items:center;align-items:center}\n.",[1],"wrap .",[1],"price_detail_info .",[1],"price_item .",[1],"price{color:#e93b3d}\n.",[1],"wrap .",[1],"price_detail_info .",[1],"total_price{margin-top:5px;margin-bottom:11px;text-align:right;color:#333;font-size:16px;line-height:24px;height:24px}\n.",[1],"wrap .",[1],"price_detail_info .",[1],"total_price .",[1],"price{color:#e93b3d}\n.",[1],"wrap .",[1],"price_detail_info .",[1],"daifu{background-color:#d8daff;color:#7a87c8}\n.",[1],"wrap .",[1],"price_detail_info .",[1],"check_order{background-color:#e93b3d;color:#fff;margin-top:10px}\n.",[1],"wrap .",[1],"btn{width:100%}\n.",[1],"wrap .",[1],"btn,.",[1],"wrap .",[1],"btn .",[1],"pay_btn{display:-webkit-flex;display:flex;height:46px}\n.",[1],"wrap .",[1],"btn .",[1],"pay_btn{-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;border-radius:5px;font-size:18px}\n.",[1],"wrap .",[1],"footer_btn{position:fixed;bottom:0;width:100%;height:46px;line-height:46px;text-align:center;font-size:16px;border-radius:0;z-index:2}\n.",[1],"wrap .",[1],"footer_btn.",[1],"wx_pay{background-color:#06ba04;color:#fff}\n.",[1],"wrap .",[1],"footer_btn.",[1],"check_order,.",[1],"wrap .",[1],"footer_btn.",[1],"go_to_jd{background-color:#e93b3d;color:#fff}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/daifu/daifu.wxss:1:7012)",{path:"./pages/daifu/daifu.wxss"});
}