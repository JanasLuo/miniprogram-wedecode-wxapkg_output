var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['sub-trade/restaurant/category/category.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-trade/restaurant/header-v2/header-v2.json'] = {"component":true,"usingComponents":{"sg-custom-nav":"../../../components/sg-custom-nav/sg-custom-nav","toast":"../../../components/toast/toast","friendAssistance":"../../../components/friend-assistance/index","coupon-new-user":"../../../components/new-user-discount/index","sg-dynamic-tag":"../../../components/sg-dynamic-tag/index","count-down":"../../../components/countdown/index","lx-event":"../../../components/lx-expose/index","modal":"/components/modal/modal","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-trade/restaurant/header/header.json'] = {"component":true,"usingComponents":{"toast":"../../../components/toast/toast","friendAssistance":"../../../components/friend-assistance/index","coupon-new-user":"../../../components/new-user-discount/index","sg-dynamic-tag":"../../../components/sg-dynamic-tag/index","count-down":"../../../components/countdown/index","lx-event":"../../../components/lx-expose/index","dynamic-tag":"../../../drug-components/dynamic-tag/index","modal":"/components/modal/modal","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-trade/restaurant/restaurant.json'] = {"disableScroll":true,"navigationBarTextStyle":"white","navigationBarBackgroundColor":"#333333","navigationStyle":"custom","usingComponents":{"sg-custom-nav":"../../components/sg-custom-nav/sg-custom-nav","activity-banner":"../../components/activity-banner/activity-banner","share-canvas":"../../components/share-canvas/index","guide-collection":"../../components/guide-collection/guide-collection","spuItem":"../../components/spuItem/spuItem","cart":"../../components/cart/cart-ui/cart","header":"./header/header","header-v2":"./header-v2/header-v2","modal-food":"../../components/modal-food/modal-food","nonsale":"../../components/modal-nonsale/nonsale","category":"./category/category","sg-scroll-view":"./sg-scroll-view/sg-scroll-view","scan-goods-module":"./scan-goods-module/index","scan-no-goods-module":"./scan-no-goods-module/index","msg-box":"../../components/msg-box/msg-box","activity-float":"../../components/activity-float/index","switch-poi":"./switch-poi/index","async-pop-group-a-dialog":"../../sub-async-components-package/async-components/pop-group-a-dialog/index","async-pop-group-a-face2face":"../../sub-async-components-package/async-components/pop-group-a-face2face/index","async-pop-group-a-poster":"../../sub-async-components-package/async-components/pop-group-a-poster/index","async-share-canvas-2":"../../sub-async-components-package/async-components/share-canvas-2/index","async-restaurant-and-goods-detail-share-coupon-packet":"../../sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index","activity-dialog":"../../components/activity-dialog/activity-dialog","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"},"componentPlaceholder":{"async-pop-group-a-dialog":"view","async-pop-group-a-face2face":"view","async-pop-group-a-poster":"view","async-share-canvas-2":"view","async-restaurant-and-goods-detail-share-coupon-packet":"view"}};
		__wxAppCode__['sub-trade/restaurant/scan-goods-module/index.json'] = {"component":true,"usingComponents":{"toast":"../../../components/toast/toast","food-count-unit":"../../../components/food-count-unit/food-count-unit","flash-price":"../../../npm/@sgfe/shangou_wxapp_components/dist/components/FlashPrice/index","modal":"/components/modal/modal","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-trade/restaurant/scan-no-goods-module/index.json'] = {"component":true,"usingComponents":{"toast":"../../../components/toast/toast","modal":"/components/modal/modal","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-trade/restaurant/sg-scroll-view/sg-scroll-view.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-trade/restaurant/switch-poi/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./sub-trade/restaurant/header-v2/header-v2.wxml"]=["./components/coupons-details/coupons-details.wxml","./sub-trade/restaurant/header-v2/assist-coupon.wxml",];__WXML_DEP__["./sub-trade/restaurant/header/header.wxml"]=["./components/coupons-details/coupons-details.wxml","./sub-trade/restaurant/header/assist-coupon.wxml",];__WXML_DEP__["./sub-trade/restaurant/restaurant.wxml"]=["./components/spuItem/spuItemLoading.wxml","./pages/base-template.wxml","./sub-trade/restaurant/loading-template/loading-template.wxml",];__WXML_DEP__["./sub-trade/restaurant/scan-goods-module/index.wxml"]=["./pages/base-component/toast.wxml",];__WXML_DEP__["./sub-trade/restaurant/scan-no-goods-module/index.wxml"]=["./pages/base-component/toast.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16 || [];
function gz$gwx16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_1)return __WXML_GLOBAL__.ops_cached.$gwx16_1
__WXML_GLOBAL__.ops_cached.$gwx16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'assist-coupon'])
Z([3,'b_waimai_unm9mazf_mv'])
Z([[6],[[7],[3,'couponItem']],[3,'lxLab']])
Z([3,'goJump'])
Z([3,'ac-item'])
Z([3,'b_waimai_unm9mazf_mc'])
Z([[7],[3,'couponItem']])
Z([[6],[[7],[3,'couponItem']],[3,'coupon_condition_text']])
Z([3,'ac-middle'])
Z([[6],[[7],[3,'couponItem']],[3,'coupon_valid_time_text']])
Z([[6],[[7],[3,'couponItem']],[3,'product_pic']])
Z([3,'ac-right'])
Z([[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,3]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,4]],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,5]]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,2]],[[2,'>'],[[6],[[7],[3,'couponItem']],[3,'ctime']],[1,0]]],[[2,'>'],[[6],[[7],[3,'couponItem']],[3,'friend_button_etime']],[1,0]]])
Z([3,'onCountOver'])
Z([3,'ac-text size24'])
Z([[2,'-'],[[6],[[7],[3,'couponItem']],[3,'friend_button_etime']],[[6],[[7],[3,'couponItem']],[3,'ctime']]])
Z([[2,'&&'],[[6],[[7],[3,'couponItem']],[3,'coupon_button_text']],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,2]]])
Z([[2,'&&'],[[6],[[7],[3,'couponItem']],[3,'coupon_button_text']],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,1]],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,3]]],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,4]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_1);return __WXML_GLOBAL__.ops_cached.$gwx16_1
}
function gz$gwx16_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_2)return __WXML_GLOBAL__.ops_cached.$gwx16_2
__WXML_GLOBAL__.ops_cached.$gwx16_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'assist-coupon'])
Z([3,'b_waimai_unm9mazf_mv'])
Z([[6],[[7],[3,'couponItem']],[3,'lxLab']])
Z([3,'goJump'])
Z([3,'ac-item'])
Z([3,'b_waimai_unm9mazf_mc'])
Z([[7],[3,'couponItem']])
Z([[6],[[7],[3,'couponItem']],[3,'coupon_condition_text']])
Z([3,'ac-middle'])
Z([[6],[[7],[3,'couponItem']],[3,'coupon_valid_time_text']])
Z([[6],[[7],[3,'couponItem']],[3,'product_pic']])
Z([3,'ac-right'])
Z([[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,3]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,4]],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,5]]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,2]],[[2,'>'],[[6],[[7],[3,'couponItem']],[3,'ctime']],[1,0]]],[[2,'>'],[[6],[[7],[3,'couponItem']],[3,'friend_button_etime']],[1,0]]])
Z([3,'onCountOver'])
Z([3,'ac-text size24'])
Z([[2,'-'],[[6],[[7],[3,'couponItem']],[3,'friend_button_etime']],[[6],[[7],[3,'couponItem']],[3,'ctime']]])
Z([[2,'&&'],[[6],[[7],[3,'couponItem']],[3,'coupon_button_text']],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,2]]])
Z([[2,'&&'],[[6],[[7],[3,'couponItem']],[3,'coupon_button_text']],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,1]],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,3]]],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'friend_coupon_status']],[1,4]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_2);return __WXML_GLOBAL__.ops_cached.$gwx16_2
}
function gz$gwx16_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_3)return __WXML_GLOBAL__.ops_cached.$gwx16_3
__WXML_GLOBAL__.ops_cached.$gwx16_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loading-template'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_3);return __WXML_GLOBAL__.ops_cached.$gwx16_3
}
__WXML_GLOBAL__.ops_set.$gwx16=z;
__WXML_GLOBAL__.ops_init.$gwx16=true;
var nv_require=function(){var nnm={"p_./sub-trade/restaurant/tools.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./sub-trade/restaurant/restaurant.wxml']={};
f_['./sub-trade/restaurant/restaurant.wxml']['tools'] =f_['./sub-trade/restaurant/tools.wxs'] || nv_require("p_./sub-trade/restaurant/tools.wxs");
f_['./sub-trade/restaurant/restaurant.wxml']['tools']();

f_['./sub-trade/restaurant/tools.wxs'] = nv_require("p_./sub-trade/restaurant/tools.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_getSubActiveMenuItem = (function (nv_a,nv_b){return(nv_a[((nt_0=(nv_b),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] && nv_a[((nt_1=(nv_b),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))].nv_receive_coupon_tip ? nv_a[((nt_2=(nv_b),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))].nv_receive_coupon_tip:null)});var nv_getStickyCouponStatus = (function (nv_a,nv_b){return(0 === nv_a[((nt_3=(nv_b),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))].nv_receive_coupon_tip.nv_coupon_status ? "get":1 === nv_a[((nt_4=(nv_b),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))].nv_receive_coupon_tip.nv_coupon_status ? "geted":"empty")});nv_module.nv_exports = ({nv_getSubActiveMenuItem:nv_getSubActiveMenuItem,nv_getStickyCouponStatus:nv_getStickyCouponStatus,});return nv_module.nv_exports;}

var x=['./sub-trade/restaurant/header-v2/assist-coupon.wxml','./sub-trade/restaurant/header/assist-coupon.wxml','./sub-trade/restaurant/loading-template/loading-template.wxml'];d_[x[0]]={}
d_[x[0]]["assist-coupon"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':assist-coupon'
r.wxVkey=b
gg.f=$gdc(f_["./sub-trade/restaurant/header-v2/assist-coupon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'lx-event',['bid',1,'lab',1],[],e,s,gg)
var xC=_mz(z,'view',['bindtap',3,'class',1,'data-bid',2,'data-item',3],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'class',8,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,9,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,10,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,fE)
var oH=_n('view')
_rz(z,oH,'class',11,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,12,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,13,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(oH,lK)
if(_oz(z,14,e,s,gg)){lK.wxVkey=1
var eN=_mz(z,'count-down',['bind:onCountOver',15,'class',1,'leftSeconds',2],[],e,s,gg)
_(lK,eN)
}
var aL=_v()
_(oH,aL)
if(_oz(z,18,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(oH,tM)
if(_oz(z,19,e,s,gg)){tM.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
tM.wxXCkey=1
_(xC,oH)
oD.wxXCkey=1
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
var z=gz$gwx16_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["assist-coupon"]=function(e,s,r,gg){
var z=gz$gwx16_2()
var b=x[1]+':assist-coupon'
r.wxVkey=b
gg.f=$gdc(f_["./sub-trade/restaurant/header/assist-coupon.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'lx-event',['bid',1,'lab',1],[],e,s,gg)
var xC=_mz(z,'view',['bindtap',3,'class',1,'data-bid',2,'data-item',3],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'class',8,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,9,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,10,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,fE)
var oH=_n('view')
_rz(z,oH,'class',11,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,12,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,13,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(oH,lK)
if(_oz(z,14,e,s,gg)){lK.wxVkey=1
var eN=_mz(z,'count-down',['bind:onCountOver',15,'class',1,'leftSeconds',2],[],e,s,gg)
_(lK,eN)
}
var aL=_v()
_(oH,aL)
if(_oz(z,18,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(oH,tM)
if(_oz(z,19,e,s,gg)){tM.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
tM.wxXCkey=1
_(xC,oH)
oD.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx16_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["loading-template"]=function(e,s,r,gg){
var z=gz$gwx16_3()
var b=x[2]+':loading-template'
r.wxVkey=b
gg.f=$gdc(f_["./sub-trade/restaurant/loading-template/loading-template.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx16_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-trade/restaurant/header-v2/assist-coupon.wxml'] = [$gwx16, './sub-trade/restaurant/header-v2/assist-coupon.wxml'];else __wxAppCode__['sub-trade/restaurant/header-v2/assist-coupon.wxml'] = $gwx16( './sub-trade/restaurant/header-v2/assist-coupon.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-trade/restaurant/header/assist-coupon.wxml'] = [$gwx16, './sub-trade/restaurant/header/assist-coupon.wxml'];else __wxAppCode__['sub-trade/restaurant/header/assist-coupon.wxml'] = $gwx16( './sub-trade/restaurant/header/assist-coupon.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-trade/restaurant/loading-template/loading-template.wxml'] = [$gwx16, './sub-trade/restaurant/loading-template/loading-template.wxml'];else __wxAppCode__['sub-trade/restaurant/loading-template/loading-template.wxml'] = $gwx16( './sub-trade/restaurant/loading-template/loading-template.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-trade/restaurant/header-v2/magic-coupon/header-magic-coupon-behavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=Behavior({});module.exports={RestaurantMagicCouponBehavior:a};
},{isPage:false,isComponent:false,currentFile:'sub-trade/restaurant/header-v2/magic-coupon/header-magic-coupon-behavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-trade/restaurant/js/activity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../adapter/index.js"),i=t.wxAPI.navigateTo,a={},e={onClickActivityBanner:function(){var i=(0,t.getStore)().getState().poi.data.invite_coupon_act.activityId;this.setData({"activityBanner.show":!0}),this._lxkActivityBannerClick(i)},onCloseActivityBanner:function(){this.setData({"activityBanner.show":!1})},activityToastHandle:function(i){var a=i||{},e=a.invite_coupon_act,n=a.merchantToolPoster,o=n&&n.imgUrl;if(o&&this._lxMerchantToolPosterView(),e){e.activityId&&!o&&this._lxCouponBannerView();var s=e.activityToast;if(s)t.Storage.getStorageSync("ActivityToast")||(t.Storage.setStorageSync("ActivityToast",!0),this.toast({message:s}),this._lxCouponToastView())}},merchantToolNav:function(){this._lxkActivityBannerClick("",1),i({url:this.data.merchantToolPoster.schemeUrl})},_handleActivityBannerShow:function(t){this.data.isActivity!==t&&this.setData({isActivity:t})},_handleMerChantToolBannerShow:function(t){this.data.isMerchantToolActivity!==t&&this.setData({isMerchantToolActivity:t})}};module.exports=function(t){var i=t.data;return t.data=Object.assign(i,a),Object.assign(t,e),t};
},{isPage:false,isComponent:false,currentFile:'sub-trade/restaurant/js/activity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-trade/restaurant/js/guide-page-request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../api/index.js"),i=require("../../../utils/param.js"),n=require("../../../adapter/index.js");exports.default=function(){var u=r(e().mark((function r(u){var s,a,o,d,p,g,_,c,l,y,x,I,S,f;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,s=u.redirectUrl,e.next=4,(0,n.GetWxIds)();case 4:a=e.sent,o=a.unionId,d=a.openId,s&&(p=decodeURIComponent(s),g=(0,i.getQueryString)(p,"poi_id"),_=(0,i.getQueryString)(p,"poi_id_str"),c=(0,i.getQueryString)(p,"spu_id"),l=(0,i.getQueryString)(p,"sku_id"),y=(0,i.getQueryString)(p,"page_source"),x=(0,i.getQueryString)(p,"agencyId"),I=(0,i.getQueryString)(p,"salesId"),S=(0,i.getQueryString)(p,"unionId"),25===Number(y)&&(f=JSON.stringify({wm_poi_id:g,poi_id_str:_,spu_id:c,sku_id:l,page_source:y,brand_owner_id:x,extraCondition:{AGENCYID:x,SALESID:I,UNIONID:S}}),getApp().sg_shopingGude=(0,t.shoppingGuide)({params:f,wx_union_id:o,open_id:d}))),e.next=12;break;case 10:e.prev=10,e.t0=e.catch(0);case 12:case"end":return e.stop()}}),r,null,[[0,10]])})));return function(e){return u.apply(this,arguments)}}();
},{isPage:false,isComponent:false,currentFile:'sub-trade/restaurant/js/guide-page-request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-trade/restaurant/js/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),e=i(require("./tab-goods-log.js")),_=require("../../../adapter/index.js"),a=require("../../../wmfe-ad-report/reportAdEvent.js"),o=require("../../../wmfe-ad-report/ReportType.js"),s=require("../../../api/analytics.js"),d=s.event,p=s.manual_pv,n=require("../../../utils/get-poi-id.js"),c=t({_lxPv:function(){var i="";try{i=decodeURIComponent(this.abtest)||-999}catch(t){i=this.abtest||-999}p({c_id:"c_00ft84vx",val_lab:t({abtest:i,source_from:this.team_id?0:1,poi_id:n(this.poiId,this.poi_id_str),custom:t({g_source:this.g_source,unpl:this.unpl||"",bu_id:"drug"===this.source_BU?2:void 0,abtest:i,source_from:this.team_id?0:1},this.lxParams)},this.lxParams)})},_logSwitchPoiView:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};d({event_type:"view",val_bid:"b_waimai_xq8mxpq4_mv",val_lab:t({poi_id:n(this.poiId,this.poi_id_str)||-999},i)})},_logSwitchPoiClick:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};d({event_type:"click",val_bid:"b_waimai_xq8mxpq4_mc",val_lab:t({poi_id:n(this.poiId,this.poi_id_str)||-999},i)})},logPoiItemClick:function(i){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};d({event_type:"click",val_bid:"b_waimai_4db8cce6_mc",val_lab:t({poi_id:n(this.poiId,this.poi_id_str)||-999,index:i},e)})},_lxPoiAbnormalStatusView:function(i){var t=i.pageStatus;d({event_type:"view",val_bid:"b_spo8r7nu",val_lab:{poi_id:n(this.poiId,this.poi_id_str)||-999,spu_id:this.spuId||-999,sku_id:-999,share_price:this.priceShare||-999,price:this.priceCurrent||-999,share_channel:this.utm_source||-999,page_status:t}})},_lxCouponBannerView:function(i){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2,e=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"b_waimai_1k2h5ifa_mv",_=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"view";d({event_type:_,val_bid:e,val_lab:{poi_id:n(this.poiId,this.poi_id_str),activity_id:i||this.data.activityId,activity_type:t}})},_lxMerchantToolPosterView:function(){this._lxCouponBannerView("",1)},_lxkActivityBannerClick:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2;this._lxCouponBannerView(i,t,"b_waimai_1k2h5ifa_mc","click")},_lxCouponToastView:function(){d({event_type:"view",val_bid:"b_waimai_yttg8nwi_mv",val_lab:{poi_id:n(this.poiId,this.poi_id_str)},activity_id:this.data.activityId})},_lxShareClick:function(){d({event_type:"click",val_bid:"b_waimai_7cxpvppn_mc",val_lab:{poi_id:n(this.poiId,this.poi_id_str),spu_id:this.spuId||-999,sku_id:-999}})},_lxSecondCategoryView:function(i,t){var e=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"b_gz08y7oc",_=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"view",a=this.data,o=a.menuTabs,s=a.subMenuTabs,p=o[i]||{},c=s[t]||{};d({event_type:_,val_bid:e,val_lab:{poi_id:n(this.poiId,this.poi_id_str),index:t,fst_cate_id:p.tag,fst_cate_index:i,fst_cate_name:p.name,fst_cate_type:p.type,sec_cate_id:c.tag,sec_cate_name:c.name,category_id:p.tag,category_type:p.type,traceid:p.trace_id}})},_lxSecondCategoryClick:function(i,t){this._lxSecondCategoryView(i,t,"b_kctgtxk1","click")},_lxFirstCategoryView:function(i){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"b_spz9f4yi",_=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"view",a=this.data,o=a.menuTabs,s=a.isSpreadLeftSubTag,p={fst_cate_id:o[i].tag,fst_cate_name:o[i].name,fst_cate_type:o[i].type,category_id:o[i].tag,category_type:o[i].type,traceid:o[i].trace_id};"click"===_&&(p.fst_cat_status=s?1:0),d({event_type:_,val_bid:e,val_lab:t({poi_id:n(this.poiId,this.poi_id_str),index:i},p)})},_lxFirstCategoryClick:function(i){this._lxFirstCategoryView(i,"b_g16gkfb4","click")},_lxSpuView:function(i){var t=i.index,e=i.bid,_=void 0===e?"b_1ag3uo5r":e,a=i.method,s=void 0===a?"view":a,d=i.type,p=void 0===d?[o.ReportType.viewLx,o.ReportType.viewSh]:d;this._lxSpuMultiView({index:t,bid:_,method:s,type:p})},_lxSpuClick:function(i){this._lxSpuView({index:i,bid:"b_7xkw2m0a",method:"click",type:[o.ReportType.clickLx,o.ReportType.clickSh]})},_lxSpuMultiClick:function(i){this._lxSpuMultiView({index:i,bid:"b_pytp038n",method:"click",type:[o.ReportType.clickLx,o.ReportType.clickSh]})},_lxSpuMultiView:function(i){var e=i.index,_=i.bid,o=void 0===_?"b_6epnq7vg":_,s=i.method,p=void 0===s?"view":s,c=i.type,l=void 0===c?[]:c,r=this.data,u=r.activeTypeIndex,v=r.activeTypeSubIndex,h=r.menuTabs,b=r.subMenuTabs,m=r.cartCountMap,y=r.activityId,g=r.poiInfo,f=h[u]||{},x=this.showList[e],k={spu_search_type:-999};if(x&&x._isAggregation&&(k.spu_search_type=x&&x._spu_search_type?x._spu_search_type:-999,k.category_id="search_aggregation"),x){var w=g&&g.poi_domain_type||0,S=(x.skus[0]||{}).supply_poi_sku||{},C=S.supply_poi_id_str,I=S.supply_spu_id,T=S.supply_sku_id,V=t({poi_id:n(this.poiId,this.poi_id_str),index:e,spu_id:x.id,sku_id:x.skus[0]&&x.skus[0].id,fst_cate_id:f.tag,fst_cate_name:f.name,fst_cate_type:f.type,fst_cate_index:u,sec_cate_id:-1!==v&&b[v]?b[v].tag:-999,sec_cate_index:-1!==v&&b[v]?v:-999,sec_cate_name:-1!==v&&b[v]?b[v].name:-999,item_num:m[x.id]||0,item_status:x.status,stock:x.skus[0]&&x.skus[0].real_stock,activity_id:y||-999,poi_fea_lab_name:x.product_label_picture_list&&x.product_label_picture_list[0]?1:0,act_lab_name:x.activity_tag,food_activity_type:x.activity_type,category_id:f.tag,category_type:f.type,traceid:f.trace_id,stid:this.stids,is_collection_store:w,supplier_poi_id:C,supplier_spu_id:I,supplier_sku_id:T},k);l.length>0&&(V=(0,a.reportAdEvent)({bid:o,lab:V,ad_info:x.ad_info,type:l})),d({event_type:p,val_bid:o,val_lab:V})}},_lxFoodEvent:function(i){var e=i.id,o=i.foodid,s=i.index,p=i.bid,c=i.method,l=void 0===c?"click":c,r=i.reportType,u=void 0===r?[]:r,v=this.data,h=v.activeTypeIndex,b=v.activeTypeSubIndex,m=v.menuTabs,y=v.subMenuTabs,g=v.cartCountMap,f=this.showList[s],x={spu_search_type:-999};f&&f._isAggregation&&(x.spu_search_type=f&&f._spu_search_type?f._spu_search_type:-999,x.category_id="search_aggregation");var k=(0,_.getStore)().getState().poi.skuMap,w=t({spu_id:o,sku_id:e,fst_cate_id:m[h].tag,fst_cate_index:h,sec_cate_id:-1!==b&&y[b]?y[b].tag:"",sec_cate_index:-1===b?"":b,fst_cate_name:m[h].name,fst_cate_type:m[h].type,sec_cate_name:-1!==b&&y[b]?y[b].name:"",item_num:g[o]||0,item_status:k[e].status,stock:k[e].real_stock,category_id:m[h].tag,category_type:m[h].type,traceid:m[h].trace_id,stid:this.stids},x),S=t({poi_id:n(this.poiId,this.poi_id_str),index:s},w);u.length>0&&(S=(0,a.reportAdEvent)({bid:p,lab:S,ad_info:f.ad_info,type:u})),d({event_type:l,val_bid:p,val_lab:S})},_lxAddFoodClick:function(i,t,e,_){var a="",s=[];switch(_){case"spu-item":a="b_3ibygi47",s=[o.ReportType.clickLx,o.ReportType.clickSh];break;case"modal-food":a="b_ty5rmlmq";break;default:a=""}a&&this._lxFoodEvent({id:i,foodid:t,index:e,bid:a,method:"click",reportType:s})},_lxDelFoodClick:function(i,t,e,_){var a="";switch(_){case"spu-item":a="b_2pqeky5r";break;case"modal-food":a="b_waimai_sg_jy3whm49_mc";break;default:a=""}a&&this._lxFoodEvent({id:i,foodid:t,index:e,bid:a})},_lxAddLimitView:function(i,t,e,_){var a="";switch(_){case"spu-item":a="b_gynx04mp";break;case"modal-food":break;default:a=""}a&&this._lxFoodEvent({id:i,foodid:t,index:e,bid:a,method:"view"})},__logClickImmediateBuy:function(i,t){var e=this.data,_=e.menuTabs,a=e.activeTypeIndex,o=e.subMenuTabs,s=e.activeTypeSubIndex,p=e.poiInfo,c=_[a]||{},l=o[s]||{},r=p&&p.poi_domain_type||0,u=i.skus[0]||{},v=u.supply_poi_sku||{},h=v.supply_poi_id_str,b=v.supply_spu_id,m=v.supply_sku_id;d({event_type:"click",val_bid:"b_waimai_tg5v24vj_mc",val_lab:{poi_id:n(this.poiId,this.poi_id_str),spu_id:i.id,index:t,sku_id:u.id,category_id:c.tag,category_name:c.name,category_sec_id:l.tag||-999,category_sec_name:l.name||-999,button_name:6===i.sale_type?"立即购买":"预定",kingkong_id:-1,kingkong_name:-1,is_collection_store:r,supplier_poi_id:h,supplier_spu_id:b,supplier_sku_id:m}})},lxViewStockToast:function(i,t,e){this._lxFoodEvent({id:i,foodid:t,index:e,bid:"b_4gdzzzp8",method:"view"})},lxShowNonsaleModal:function(i){this._lxSpuMultiView({index:i,bid:"b_bcgx3qzj",method:"view"})},lxViewModalFood:function(i){this._lxSpuMultiView({index:i,bid:"b_uatc5s7h",method:"view"})},_lxScanResultView:function(i){var t=i||{},e=t.scan_product_info,_=void 0===e?[]:e,a=t.upc_code,o=[];_.forEach((function(i){i.skus.forEach((function(i){o.push(i.id)}))})),d({event_type:"view",val_bid:"b_waimai_bhmhardm_mv",val_lab:{poi_id:n(this.poiId,this.poi_id_str),num:_.length,deal_id:o.join(","),upc_code:a||-1}})},_lxSearchEntranceView:function(){d({event_type:"view",val_bid:"b_waimai_wqkbtgvk_mv",val_lab:{if_med_poi:0,poi_id:n(this.poiId,this.poi_id_str),stid:""}})},logCombineAddBtnClick:function(i,t){var e=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"single";"single"===e?this._lxCombineReport(i,t,"b_waimai_j9s25fo6_mc","click",1):this._lxCombineReport(i,t,"b_waimai_j9s25fo6_mc","click",2)},logCombineSubSpuView:function(i){var t=this,e=i.detail.item;e&&e._isAggregation&&e._combine_card&&e._combine_card.spus&&e._combine_card.spus.forEach((function(i,e){1===i.skus.length&&0===i.attrs.length?t._lxCombineReport(i.id,e,"b_waimai_j9s25fo6_mv","view",1):t._lxCombineReport(i.id,e,"b_waimai_j9s25fo6_mv","view",2),t._lxCombineReport(i.id,e,"b_waimai_j3vrli90_mv","view")}))},logCombineSubSpuClick:function(i,t){this._lxCombineReport(i.id,t,"b_waimai_j3vrli90_mc","click")},_lxCombineReport:function(i,t){var e=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"b_waimai_j3vrli90_mv",_=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"view",a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"",o={poi_id:n(this.poiId,this.poi_id_str),spu_id:this.spuId,item_index:t,item_spu_id:i,spu_search_type:1,page_type:0,stid:this.stids};a&&(o.type=a),d({event_type:_,val_bid:e,val_lab:o})}},e.default);module.exports=function(i){return Object.assign(i,c),i};
},{isPage:false,isComponent:false,currentFile:'sub-trade/restaurant/js/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-trade/restaurant/js/receive-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../adapter/index.js"),o=require("../../../api/index.js"),i=require("../../../actions/poi.js"),r=n.wxAPI.navigateTo,c={tabCouponClick:function(e){var t=e.currentTarget.dataset.item;0==+t.coupon_status&&this.requestReceiveCoupon(t,"3")},getActlabels:function(){var e=this;return a(t().mark((function a(){var n,i,r,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n={wm_poi_id:e.poiId,poi_id_str:e.poi_id_str},t.prev=1,t.next=4,(0,o.actlabels)(n);case 4:i=t.sent,r=i.dynamic_short_label_json_list||[],e.setData({"poiInfo.dynamic_short_label_json_list":r}),t.next=13;break;case 9:t.prev=9,t.t0=t.catch(1),c=t.t0.msg,wx.showToast({title:c,icon:"none",duration:2e3});case 13:case"end":return t.stop()}}),a,null,[[1,9]])})))()},onCouponItemClicked:function(e){var t=e.detail,a=t.tagData,n=t.spuData,o=t.extra;if(a.click_callback_info){var i=JSON.parse(a.click_callback_info.data||"{}");if("1"===a.click_callback_info.type)this.requestReceiveCoupon(i,o);else if("1"===o){var c=i.schema_jump_url;c&&r({url:c})}else{var s=n.promotion.scheme_url;s&&r({url:s})}}},updateCoupon:function(e){if(this.data.matchAB){var t=this.data.subMenuTabs;t[this.data.activeTypeSubIndex]&&t[this.data.activeTypeSubIndex].receive_coupon_tip&&t[this.data.activeTypeSubIndex].receive_coupon_tip.coupon_id===e.coupon_id&&(t[this.data.activeTypeSubIndex].receive_coupon_tip.coupon_status=e.coupon_status,t[this.data.activeTypeSubIndex].receive_coupon_tip.coupon_button_text="已领",this.setData({subMenuTabs:t}));var a=this.data.receivedCoupons;a[e.coupon_id]={dynamic_act_label:e.dynamic_act_label},this.setData({receivedCoupons:a}),this.getActlabels()}},requestReceiveCoupon:function(r,c){var s=this;return a(t().mark((function a(){var u,p,_,d,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(0!=+r.coupon_status){t.next=18;break}if(t.prev=1,u=(0,n.getStore)().getState(),u.user.token){t.next=6;break}return s.navigateToLogin(),t.abrupt("return");case 6:return p={wm_poi_id:s.poiId,poi_id_str:s.poi_id_str,coupon_pool_id:r.coupon_pool_id,activity_id:r.activity_id,extra_data:r.extra_data,coupon_type:r.coupon_type,coupon_id:r.coupon_id},"1"===c?(p.receive_coupon_scene=c,p.scene_code="inner_wxapp",p.sub_scene_code="inner_wxapp_04"):"2"===c?(p.receive_coupon_scene=c,p.scene_code="inner_wxapp",p.sub_scene_code="inner_wxapp_05"):"3"===c&&(p.scene_code="inner_wxapp",p.sub_scene_code="inner_wxapp_06"),t.next=10,(0,o.getThisCoupon)(p);case 10:1===(_=t.sent).coupon_status&&(d=e(e({},_),{},{id:_.coupon_id}),s.toast({message:"领取成功"}),(0,n.getStore)().dispatch((0,i.setHeadercoupon)({data:d}))),t.next=18;break;case 14:t.prev=14,t.t0=t.catch(1),l=t.t0.msg,wx.showToast({title:l,icon:"none",duration:2e3});case 18:case"end":return t.stop()}}),a,null,[[1,14]])})))()}};module.exports=function(e){return Object.assign(e,c),e};
},{isPage:false,isComponent:false,currentFile:'sub-trade/restaurant/js/receive-coupon.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-trade/restaurant/js/smooth-render.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/defineProperty"),r=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),s=e(require("../../../utils/isIOSSystem.js")),o=e(require("../../../api/current-limiting-utils.js")),i=e(require("../../../utils/image-scale.js")),u=e(require("../../../utils/isShowRise.js")),c=require("../../../api/index.js"),d=require("../../../adapter/index.js"),l=e(require("../../../utils/business/errorInfoReport.js")),h=require("../../../constants.js"),p=require("../../../utils/find-index.js"),g=require("../../../utils/array-unique.js"),_=require("../../../utils/rpxTranslate.js"),f=require("../../../components/activity-float/index.outlet.js"),m={data:{smoothRender:{showList:[],showFooterLoading:!1,showHeaderLoading:!1,currentItemIndex:0,scrollAnimation:!1,scrollTop:_(80,"px"),refreshing:!1,pullText:"下拉可以加载",releaseText:"松开立即加载",loadingText:"正在加载...",finishText:"加载完成",loadmoreText:"正在加载",nomoreText:"没有更多啦",nomore:!1,spuCanScroll:!0}},methods:{_initHomepage:function(){var e=arguments,t=this;return n(a().mark((function r(){var n,s,o,i;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:n=e.length>0&&void 0!==e[0]?e[0]:0,s=e.length>1&&void 0!==e[1]?e[1]:0,o=e.length>2&&void 0!==e[2]?e[2]:0,t.tagIndex=n,t.subTagIndex=s,t.subPageIndex=o,t.setData({"smoothRender.showList":[]}),r.prev=7,t.showList=t._getCachedData(n,s).spus,r.next=15;break;case 11:return r.prev=11,r.t0=r.catch(7),t.medQualityReport.reportPageRenderFailure({exp_code:-999,exp_msg:r.t0.message}),r.abrupt("return");case 15:return i=t.setList(0,25,t.showList,"smoothRender.showList"),t.metricsFMP(i,{key:"fst"},(function(){var e={buzType:t.buz_type,index:[n,s]};t.showList.length||l.default.raptorSetMetric("MEDWXRestuarantAPIRequestSpuFail",1,e),t.medQualityReport.reportPageRenderSuccess(e)})),r.next=19,t.getHeaderHeight();case 19:t.headerHeight=r.sent,Array.from({length:4}).forEach((function(e,r){t.onSpuItemShow(r)}));case 21:case"end":return r.stop()}}),r,null,[[7,11]])})))()},_onPullDownRefresh:function(){var e=this;return n(a().mark((function t(){var r;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return l.default.raptorSetMetric("SGRestuarantPullDownRefresh",1),e.setData({"smoothRender.refreshing":!0}),e.getPreDataReady=!1,t.next=5,e.getPrevData();case 5:if(r=t.sent,l.default.raptorSetMetric("SGRestuarantPullDownRefreshSuccess",1),e.getPreDataReady=!0,e.setData({tagIndex:e.tagIndex,subIndex:e.subTagIndex}),d.eventBus.fire("cacheHandleHeaderScroll"),d.eventBus.off("cacheHandleHeaderScroll"),!r){t.next=20;break}return e._highlightTag(e.tagIndex,e.subTagIndex),e.setData({"smoothRender.refreshing":!1}),t.next=16,e.getHeaderHeight();case 16:e.headerHeight=t.sent,Array.from({length:4}).forEach((function(t,r){e.onSpuItemShow(r)})),t.next=21;break;case 20:e.setData({"smoothRender.refreshing":!1,"smoothRender.isBottom":!0});case 21:case"end":return t.stop()}}),t)})))()},_onPullUpRefresh:function(){var e=this;return n(a().mark((function t(){var r;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.mpShopNew||0!==e.data.pageScrollTop){t.next=2;break}return t.abrupt("return");case 2:return l.default.raptorSetMetric("SGRestuarantPullUpRefresh",1),e.setData({"smoothRender.refreshing":!0}),t.next=6,e.getNextData();case 6:if(r=t.sent,l.default.raptorSetMetric("SGRestuarantPullUpRefreshSuccess",1),!r){t.next=17;break}return e._highlightTag(e.tagIndex,e.subTagIndex),e.setData({"smoothRender.refreshing":!1}),t.next=13,e.getHeaderHeight();case 13:e.headerHeight=t.sent,Array.from({length:4}).forEach((function(t,r){e.onSpuItemShow(r)})),t.next=18;break;case 17:e.setData({"smoothRender.refreshing":!1,"smoothRender.isTop":!0});case 18:case"end":return t.stop()}}),t)})))()},sgScroll:function(e){var t=this,r=e.detail,a=r.scrollTop,n=void 0===a?0:a,s=r.needRender,o=void 0!==s&&s;f.triggerScroll(this.route,n),this._timeId&&clearTimeout(this._timeId),this._timeId=setTimeout((function(){var e=t.getCurrentItemIndex(n);(!t.scrollLoading&&e>t.nowIndex-15||o)&&(t.scrollLoading=!0,t.setData(Object.assign({},t.setList(t.nowIndex,t.nowIndex+25,t.showList,"smoothRender.showList")),(function(){t.scrollLoading=!1}))),isNaN(e)||t.onSpuItemShow(e+4)}),100)},scrollToLower:function(){var e=this;return n(a().mark((function t(){var r,n;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.addscrollloading&&e.canNext){t.next=2;break}return t.abrupt("return");case 2:return e.addscrollloading=!0,t.next=5,e._requestSmoothMenuData(e.tagIndex,e.subTagIndex,!0,!0);case 5:r=e.tagIndex,n=e.subTagIndex,e.showList=e._getCachedData(r,n).spus,e.addscrollloading=!1,e.sgScroll({detail:{needRender:!0}});case 10:case"end":return t.stop()}}),t)})))()},scrollToUpper:function(){this.setData({"smoothRender.isTagHasMore":!1})},getPrevData:function(){var e=this;return n(a().mark((function t(){var n,s;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e._prevTag(e.tagIndex,e.subTagIndex);case 2:if((n=t.sent).length){t.next=5;break}return t.abrupt("return",!1);case 5:return e.showList=n,s=e.setList(0,25,e.showList,"smoothRender.showList",!0),e.setData(r({"smoothRender.scrollTop":0,"smoothRender.currentItemIndex":0},s)),t.abrupt("return",!0);case 9:case"end":return t.stop()}}),t)})))()},getNextData:function(){var e=this;return n(a().mark((function t(){var n,o;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e._nextTag(e.tagIndex,e.subTagIndex);case 2:if((n=t.sent).length){t.next=5;break}return t.abrupt("return",!1);case 5:return e.showList=n,o=e.setList(0,25,e.showList,"smoothRender.showList",!0),s.default&&e.setData({"smoothRender.showList":[]}),e.setData(r({"smoothRender.scrollTop":0,"smoothRender.currentItemIndex":0},o)),t.abrupt("return",!0);case 10:case"end":return t.stop()}}),t)})))()},_chooseTagSmooth:function(e,t){var r=this;return n(a().mark((function n(){return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return h.isZfbWmMp&&r.setData({"smoothRender.spuCanScroll":!1}),r.subPageIndex=0,a.next=4,r._getTagData(e,t);case 4:return a.next=6,r.getHeaderHeight();case 6:r.headerHeight=a.sent,Array.from({length:4}).forEach((function(e,t){r.onSpuItemShow(t)}));case 8:case"end":return a.stop()}}),n)})))()},_getTagData:function(e,t){var s=this;return n(a().mark((function n(){var o;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s.showList=[],s._highlightTag(e,t,!1),a.next=4,s._requestSmoothMenuData(e,t,!0,!1);case 4:s.tagIndex=e,s.subTagIndex=t,s.showList=s._getCachedData(e,t).spus,o=s.setList(0,25,s.showList,"smoothRender.showList",!0),h.isZfbWmMp?s.setData({"smoothRender.spuCanScroll":!0},(function(){s.setData(r({"smoothRender.scrollTop":0,"smoothRender.currentItemIndex":0},o))})):s.setData(r({"smoothRender.scrollTop":0,"smoothRender.currentItemIndex":0},o));case 9:case"end":return a.stop()}}),n)})))()},_nextTag:function(e,t){var r=this;return n(a().mark((function n(){var s,o,i,u,c;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(s=(0,d.getStore)().getState(),o=s.poi.food_spu_tags,i=0,u=0,!r._ifHasSubTag(e)){a.next=17;break}if(!(t<o[e].tags.length-1)){a.next=10;break}i=e,u=t+1,r.subPageIndex=0,a.next=15;break;case 10:if(t!==o[e].tags.length-1){a.next=15;break}if(!((i=e+1)>=o.length)){a.next=14;break}return a.abrupt("return",[]);case 14:r._ifHasSubTag(i)&&(u=0);case 15:a.next=21;break;case 17:if(!((i=e+1)>=o.length)){a.next=20;break}return a.abrupt("return",[]);case 20:r._ifHasSubTag(i)&&(u=0);case 21:return(i>0||u>0)&&r._handleActivityBannerShow(!1),c=[],a.next=25,r._requestSmoothMenuData(i,u,!0,!1);case 25:return c=r._getCachedData(i,u).spus,r.tagIndex=i,r.subTagIndex=u,a.abrupt("return",c);case 29:case"end":return a.stop()}}),n)})))()},_prevTag:function(e,t){var r=this;return n(a().mark((function n(){var s,o,i,u,c;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(s=(0,d.getStore)().getState(),o=s.poi.food_spu_tags,r.subPageIndex=0,i=0,u=0,!(t>0)){a.next=9;break}i=e,u=t-1,a.next=14;break;case 9:if(0!==t&&-1!==t){a.next=14;break}if(!((i=e-1)<0)){a.next=13;break}return a.abrupt("return",[]);case 13:u=r._ifHasSubTag(i)?o[i].tags.length-1:-1;case 14:return 0!==i||-1!==u&&0!==u||r._handleActivityBannerShow(!0),a.next=17,r._requestSmoothMenuData(i,u,!0,!1);case 17:return c=r._getCachedData(i,u).spus,r.tagIndex=i,r.subTagIndex=u,a.abrupt("return",c);case 21:case"end":return a.stop()}}),n)})))()},getCurrentItemIndex:function(e){return parseInt((e-this.headerHeight)/this.itemHeight,10)},setList:function(e,r,a,n,s){var o=this,i={},u={};return e=e>0?e:0,r>a.length&&(r=a.length),this.nowIndex=r,r===a.length?this.canNext=!0:this.canNext=!1,a.slice(e,r+1).forEach((function(t,r){s?u[r+e]=o.processShowList(t):i["".concat(n,".").concat(r+e)]=o.processShowList(t)})),s&&Object.assign(i,t({},n,u)),i},processShowList:function(e){var t=e.picture,r=e.activity_act_text,a=e.freeget_url,n=e.product_label_picture_list,s=e.status,o=e.highlight,c=e.name,d=e.month_saled,l=e.promotion_info,h=e.stock_label,p=e.skus,g=e.id,_=e.attrs,f=e.unit,m=e.min_price,x=e.status_remind_list,S=e.promotion,b=e.product_under_label,v=e._spu_search_type,I=void 0!==v&&v,w=e._isAggregation,R=void 0!==w&&w,T=e._combine_card,y=void 0===T?{}:T,D=e.vague_picture,k=e.dynamic_act_labels,L=void 0===k?[]:k,P=e.month_saled_content,q=e.praise_rate,H=e.product_type,C=e.unify_price,F=e.kano_static_labels,A=e.ad_info,M=e.sale_type,j=e.pre_order_show_info;S&&S.label_pic&&(S.label_pic=(0,i.default)(S.label_pic));var E=(0,u.default)(p);return{picture:t,activity_act_text:r,freeget_url:a,product_label_picture_list:n,status:s,highlight:o,name:c,month_saled:d,promotion_info:l,stock_label:h,skus:p,id:g,attrs:_,rise:E,unit:f,min_price:m,textOriginPrice:""===E?p[0].origin_price:"",status_remind_list:x,promotion:S,product_under_label:b,_spu_search_type:I,_isAggregation:R,_combine_card:y,vague_picture:D,dynamic_act_labels:L,month_saled_content:P,praise_rate:q,product_type:H,unify_price:C,kano_static_labels:F,ad_info:A,sale_type:M,pre_order_show_info:j}},getHeaderHeight:function(){var e=this;return new Promise((function(t){wx.createSelectorQuery().in(e).select("#tab-header").boundingClientRect((function(e){e&&t(e.height)})).exec()}))},_requestSmoothMenuData:function(e,t,r,s){var o=this;return n(a().mark((function n(){var i,u,c,d,l,h,g,_,f,m,x,S,b,v,I;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(a.prev=0,i=o._getCachedData(e,t),u=i.tag,c=i.type,d=i.extra,l=i.spus,h=i.allSortedSpuId,g=[],s&&(g=o.showList),m=!1,o.subPageHasNextPage=m,!(null==h||Array.isArray(h)&&0===h.length)){a.next=16;break}return a.next=11,o.requestSpusAndSortedIds(e,t,u,c,o.subPageHasNextPage?o.subPageIndex:0);case 11:x=o._getCachedData(e,t),l=x.spus,h=x.allSortedSpuId||[],m=x.has_next_page,o.subPageHasNextPage=m;case 16:if(m&&(o.subPageIndex+=1),r?(_=g&&g.length>0?p(h,(function(e){return e===g[g.length-1].id})):-1,f=h.slice(_+1,_+50+1)):(g&&g.length>0?-1===(_=p(h,(function(e){return e===g[0].id})))&&(_=h.length):_=h.length,f=h.slice(_>50?_-50:0,_)),S=[],b={},l.forEach((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};b[e.id]=!0})),f.forEach((function(e){e&&!b[e]&&S.push(e)})),m||h.length>5&&f.length||S.length?o.setData({"smoothRender.isTagHasMore":!0}):o.setData({"smoothRender.isTagHasMore":!1}),!(S.length>0)){a.next=26;break}return a.next=26,o.requestSmoothSpus(S,e,t,u,c,d);case 26:a.next=33;break;case 28:a.prev=28,a.t0=a.catch(0),v=a.t0.code,I=a.t0.message,console.error(v,I);case 33:case"end":return a.stop()}}),n,null,[[0,28]])})))()},_highlightTag:function(e,t){var r=this,a=arguments.length>2&&void 0!==arguments[2]&&arguments[2];if(!a){var n=(0,d.getStore)().getState(),s=n.poi.food_spu_tags;if(e<0||e>=s.length)return;var o=this._getCachedData(e,t);if(o.activity_info&&o.activity_info.activity_text){var i=o.activity_info.activity_text;o.activity_info.activity_text=i?i.replace("<highlight>","").replace("</highlight>",""):i}var u={name:o.name,description:o.description,tag:o.tag,activityStreamer:o.activity_info,isIncrediblePrice:33===o.type},c=t>-1?this.getSubMenuTabs(s,e):[],l=this.data.matchAB;this.setData({activeTypeIndex:parseInt(e,10),activeTypeSubIndex:parseInt(t,10),menuData:u,subMenuTabs:c,isSpreadLeftSubTag:!0,leftTabScrollTop:this._calScrollCenter(e,t,l?0:c.length)},(function(){c.forEach((function(t,a){r._lxSecondCategoryView(e,a)}))}))}},requestSpusAndSortedIds:function(e,t,r,s){var i=arguments,u=this;return n(a().mark((function n(){var d,h,p,_,f,m;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return d=i.length>4&&void 0!==i[4]?i[4]:0,u.loading(!0),u.scrollConst.isRequesting=!0,a.prev=3,a.next=6,(0,c.spuTagProducts)({wm_poi_id:u.data.poiId,poi_id_str:u.data.poi_id_str||"",spu_tag_id:r,tag_type:s,page_index:d,isFromShareCardForFanpa:u.isFromShareCardForFanpa});case 6:return(h=a.sent).index=e,h.subIndex=t,(null===h.allSortedSpuId||Array.isArray(h.allSortedSpuId)&&0===h.allSortedSpuId.length)&&Array.isArray(h.product_spu_list)&&h.product_spu_list.length>0&&(h.allSortedSpuId=[],h.product_spu_list.forEach((function(e){h.allSortedSpuId.push(e.id)}))),h.allSortedSpuId=h.allSortedSpuId||[],u._hackErrorSpus(h.allSortedSpuId,h.product_spu_list),h.allSortedSpuId=g(h.allSortedSpuId),u.setProducts(h),a.abrupt("return",h.product_spu_list);case 17:throw a.prev=17,a.t0=a.catch(3),p=a.t0||{},_=p.code,f=p.message,(m=(0,o.default)(Number(_),f||""))&&u.toast({message:m}),_?l.default.raptorSetMetric("SGWXRestuarantSputagProductsAPIRequestFail",1,{code:_,message:f}):l.default.reportErrorInfo("SGWXRestuarantSputagProductsAPIReqJsError",a.t0),{message:f};case 24:return a.prev=24,u.loading(!1),u.scrollConst.isRequesting=!1,a.finish(24);case 28:case"end":return a.stop()}}),n,null,[[3,17,24,28]])})))()},requestSmoothSpus:function(e,t,r,s,i,u){var d=this;return n(a().mark((function n(){var l,h,p,_,f,m,x,S,b,v,I,w,R,T;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return d.loading(!0),d.scrollConst.isRequesting=!0,a.prev=2,e.length>50&&(e=e.slice(0,50)),l=d.data.poiInfo||{},h=l.buz_type,_=(p=void 0===h?"":h)&&9===p?{wm_poi_id:d.data.poiId,poi_id_str:d.data.poi_id_str||"",spuIds:e,drug_spu_tag_id:s,extra:u,isFromShareCardForFanpa:d.isFromShareCardForFanpa}:{wm_poi_id:d.data.poiId,poi_id_str:d.data.poi_id_str||"",spuIds:e,spu_tag_id:s,tag_type:i,extra:u,isFromShareCardForFanpa:d.isFromShareCardForFanpa},a.next=8,(0,c.smoothRender)(_);case 8:f=a.sent,(m=f.product_spu_list)&&0===m.length&&d.setData({"smoothRender.isTagHasMore":!1}),x=d._getCachedData(t,r),S=x.current_page,b=x.has_next_page,v=x.product_count,I=x.allSortedSpuId,d._hackErrorSpus(I,m),I=g(I),d.setProducts({allSortedSpuId:I,product_tag_id:s,product_spu_list:m,current_page:S,has_next_page:b,product_count:v,index:t,subIndex:r}),a.next=27;break;case 19:throw a.prev=19,a.t0=a.catch(2),w=a.t0.code,R=a.t0.message,(T=(0,o.default)(Number(w),""))&&d.toast({message:T}),console.error(w,R),{message:R};case 27:return a.prev=27,d.loading(!1),d.scrollConst.isRequesting=!1,a.finish(27);case 31:case"end":return a.stop()}}),n,null,[[2,19,27,31]])})))()},_hackErrorSpus:function(){for(var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1?arguments[1]:void 0,r={},a=0;a<t.length;)-99===t[a].status?(r[t[a].id]=!0,t.splice(a,1)):a+=1;for(var n=0;n<e.length;)r[e[n]]?e.splice(n,1):n+=1},_getCachedData:function(e,t){var r=(0,d.getStore)().getState().poi.food_spu_tags;if(!r)throw new Error("数据加载出错");return this._ifHasSubTag(e)?r[e].tags[t]:r[e]},_updateData:function(e){this.setData({"smoothRender.showList":e})}}};module.exports=function(e){var t=e.data;return e.data=Object.assign(t,m.data),Object.assign(e,m.methods),e};
},{isPage:false,isComponent:false,currentFile:'sub-trade/restaurant/js/smooth-render.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-trade/restaurant/js/tab-goods-log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../../utils/business/newOwlErrorManager.js");module.exports={__logClickProductInfo:function(o){var i=o.index,t=o.item;t&&t._spu_search_type&&1===t._spu_search_type?this.logCombineSubSpuClick(t,i):this._lxSpuClick(i)},__logViewNonsale:function(o){var i=o.index;try{this.lxShowNonsaleModal(i)}catch(o){console.error(o)}},__logViewFoodModal:function(o){var i=o.original_index;try{this.lxViewModalFood(i)}catch(o){console.error(o)}},__logClickMultiSpuBtn:function(i){var t=i.item,r=i.index,e=i.stype;try{"spu-item"===e&&(this._lxSpuMultiClick(r),o.owlErrorManager.append({pageComponent:"restaurant",action:"clickMultiSpu",extroInfo:{poi_id:this.poiId,spu_id:t.id,sku_id:t.skus[0].id}}))}catch(o){console.error(o)}},__logClickAddFood:function(i,t,r,e){try{this._lxAddFoodClick(i,t,r,e),o.owlErrorManager.append({pageComponent:"restaurant",action:"clickAddFood",extroInfo:{poi_id:this.poiId,spu_id:t,sku_id:i}})}catch(o){console.error(o)}},__logClickAddLimit:function(o,i,t,r){try{this._lxAddLimitView(o,i,t,r)}catch(o){console.error(o)}},__logViewStockToast:function(o,i,t){try{this.lxViewStockToast(o,i,t)}catch(o){console.error(o)}},__logClickDelFood:function(i,t,r,e){try{this._lxDelFoodClick(i,t,r,e),o.owlErrorManager.append({pageComponent:"restaurant",action:"clickDelFood",extroInfo:{poi_id:this.poiId,spu_id:t,sku_id:i}})}catch(o){console.error(o)}}};
},{isPage:false,isComponent:false,currentFile:'sub-trade/restaurant/js/tab-goods-log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-trade/restaurant/js/tab-goods.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../adapter/index.js"),s=e(require("../../../utils/rpxTranslate.js")),o=e(require("../../../utils/business/errorInfoReport.js")),u=require("../../../utils/array-unique.js"),c={activeTypeIndex:0,activeTypeSubIndex:-1,menuTabs:[],subMenuTabs:[],menuData:{},onLoadTagSubIndex:-1,onLoadFocusTag:"",leftTabScrollTop:0,isSpreadLeftSubTag:!0,spuRecycleViewTop:0,cartCountMap:{},isActivity:!1,isMerchantToolActivity:!0},d={methods:{handleOnShowMenu:function(){var e=this,t={};this._renderFirstTag(t),this.setData(i({},t),(function(){var t=e.data,a=t.subMenuTabs,r=void 0===a?[]:a,i=t.activeTypeIndex;r.forEach((function(t,a){e._lxSecondCategoryView(i,a)})),e.perfAddFmpPoint&&e.perfAddFmpPoint()})),this._initRecycleContainer(t)},_renderFirstTag:function(e){var t=(0,n.getStore)().getState().poi.food_spu_tags,a=this.onLoadFocus,i=this.findIdxAndSubIdx(t,a),s=r(i,4),o=s[0],c=s[1],d=s[3];d&&(e.focusToId="spu-".concat(d,"-").concat(a.spu_id));try{var h=this._getCachedData(o,c),l=h.tag,p=h.product_count,g=h.has_next_page,f=h.current_page,v=h.spus,b=h.allSortedSpuId,_=void 0===b?[]:b;if((null===_||Array.isArray(_)&&0===_.length)&&v.length>=0&&(_=[],v.forEach((function(e){_.push(e.id)}))),this._hackErrorSpus(_,v),_=u(_),this.setProducts({allSortedSpuId:_,product_tag_id:l,product_count:p,product_spu_list:v,has_next_page:g,current_page:f,index:o,subIndex:c}),h.activity_info&&h.activity_info.activity_text){var x=h.activity_info.activity_text;h.activity_info.activity_text=x?x.replace("<highlight>","").replace("</highlight>",""):x}var S={name:h.name,description:h.description,tag:h.tag,activityStreamer:h.activity_info,isIncrediblePrice:33===h.type};0!==o||-1!==c&&0!==c?this._handleActivityBannerShow(!1):this._handleActivityBannerShow(!0);var y=this.getMenuTabs(t),T=c>-1?this.getSubMenuTabs(t,o):[];Object.assign(e,{menuData:S,menuTabs:y,subMenuTabs:T,activeTypeIndex:o,activeTypeSubIndex:c})}catch(e){console.error(e)}},getMenuTabs:function(e){return e.map((function(e){var t=e.name,a=e.tag,r=e.icon,i=e.type,n=e.trace_id,s=r;return"op0050"===a&&(s="https://p0.meituan.net/travelcube/45662b4d1968fd75bff38de23f6d62641421.png"),{name:t,tag:a,icon:s,type:i,category_type:e.category_type||"-999",trace_id:n||"-999",big_pic_url:e.big_pic_url}}))},getSubMenuTabs:function(e,t){return e[t].tags.map((function(e){return{name:e.name,tag:e.tag,sub_name:e.sub_name,receive_coupon_tip:e.receive_coupon_tip}}))},_initRecycleContainer:function(e){var r=this;return a(t().mark((function a(){var i,s,o,u,c,d,h,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if("restaurant"===r.pageName){t.next=5;break}throw"卡住啦,请返回首页重新进入商家页",r.medQualityReport.reportPageRenderFailure({exp_code:-999,exp_msg:"卡住啦,请返回首页重新进入商家页"}),{message:"卡住啦,请返回首页重新进入商家页"};case 5:return t.prev=5,i=e.activeTypeIndex,s=e.activeTypeSubIndex,o=e.subMenuTabs,r._initHomepage(i,s),t.next=10,r.getDomHeight("#panel-food-content");case 10:u=t.sent,c=u&&u.height,r.leftTabHeight=c,null!==c&&(d=(0,n.getStore)().getState(),h=d.wx.windowHeight,l=r.data.matchAB,r.setData({spuRecycleViewTop:h-c,leftTabScrollTop:r._calScrollCenter(i,s,l?0:o.length,c)})),t.next=19;break;case 16:t.prev=16,t.t0=t.catch(5),console.error(t.t0);case 19:case"end":return t.stop()}}),a,null,[[5,16]])})))()},_calScrollCenter:function(e,t,a){if(this.leftTabHeight>0){var r=Math.floor((0,s.default)(98,"px")),i=r*(e+1);if(a>0&&(i+=r*(t+1)),i>this.leftTabHeight/2)return i-this.leftTabHeight/2}else console.error("move center error.");return 0},firstCategoryView:function(e){var t=e.detail,a=(void 0===t?{}:t).index;this._lxFirstCategoryView(a)},closeModal:function(){this.data.showFixed&&this.setData({showFixed:!1})},chooseTag:function(e){var r=this;return a(t().mark((function a(){var i,n,s,u,c,d,h,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=e.currentTarget.dataset,n=i.index,s=i.subIndex,u=i.ctype,o.default.raptorSetMetric("SGRestuarantTabClick",1,{ctype:u}),c=function(){o.default.raptorSetMetric("SGRestuarantTabRenderSuccess",1,{ctype:u})};try{"0"===u?r._lxFirstCategoryClick(n):"1"===u&&r._lxSecondCategoryClick(n,s)}catch(e){console.error(e)}if("0"!==u){t.next=9;break}if(n!==r.data.activeTypeIndex){t.next=9;break}return r.setData({isSpreadLeftSubTag:!r.data.isSpreadLeftSubTag}),c(),t.abrupt("return",!1);case 9:if(s!==r.data.activeTypeSubIndex){t.next=12;break}return c(),t.abrupt("return",!1);case 12:return void 0===s&&(s=r._ifHasSubTag(n)?0:-1),r.setData({tagIndex:n,subIndex:s}),t.next=16,r._chooseTagSmooth(n,s);case 16:return c(),d=r.data,h=d.activeTypeIndex,l=d.activeTypeSubIndex,0!==h||-1!==l&&0!==l?(r._handleActivityBannerShow(!1),r._handleMerChantToolBannerShow(!1)):(r._handleActivityBannerShow(!0),r._handleMerChantToolBannerShow(!0)),t.abrupt("return",!0);case 20:case"end":return t.stop()}}),a)})))()},_ifHasSubTag:function(e){var t=(0,n.getStore)().getState().poi.food_spu_tags;return!!(t&&t[e]&&t[e].tags&&t[e].tags.length>0)},getDomHeight:function(e){var t=this;try{wx.createSelectorQuery().in(this).select(e).fields({size:!0},(function(){})).exec()}catch(e){console.error(e)}return new Promise((function(a){wx.createSelectorQuery().in(t).select(e).fields({size:!0},a).exec()}))},onSpuItemShow:function(e){var t=this.showList[e];if(t&&(!this.hasViewedSpuItems||!this.hasViewedSpuItems.has(t.id))){try{var a=this.data.poiInfo;this._lxSpuView({index:e}),1===t.skus.length&&0===t.attrs.length&&this._lxFoodEvent({id:t.skus[0].id,foodid:t.id,index:e,bid:"b_gynx04mp",method:"view"}),0!==t.status||!a||1!==a.status||1===t.skus.length&&0===t.attrs.length||this._lxSpuMultiView({index:e})}catch(e){console.error(e)}this.hasViewedSpuItems||(this.hasViewedSpuItems=new Map),this.hasViewedSpuItems.set(t.id,!0)}},findIdxAndSubIdx:function(e){for(var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a=[0,-1,-1],r=t||{},i=r.spu_id,n=r.tag,s=i?null:n,o=0,u=e.length;o<u;o++){var c=e[o],d=c.spus,h=c.tag,l=c.tags,p=c.selected;if(!i&&!s){a=l&&l.length>0?[0,0,-1]:[0,-1,-1];break}if(i)if(l&&l.length>0)for(var g=0;g<l.length;g++){var f=l[g],v=f.spus,b=f.tag;if(1===f.selected||0===o&&0===g&&this.isAutoOpenCart)for(var _=0,x=v.length;_<x;_++){var S=v[_];if("".concat(S.id)==="".concat(i))return S.highlight=!0,[o,g,_,b]}}else{if(1!==p&&(0!==o||!this.isAutoOpenCart))continue;for(var y=0,T=d.length;y<T;y++){var m=d[y];if("".concat(m.id)==="".concat(i))return m.highlight=!0,[o,-1,y,h]}}if(s){if(!(l&&l.length>0)){if(1!==p)continue;return[o,-1,-1]}for(var w=0;w<l.length;w++){var I=l[w],M=I.tag;if(1===I.selected)return[o,w,-1,M]}}}if(s){var C=e[0]||{},A=C.tags,k=void 0===A?[]:A;a=k&&k.length>0?[0,0,-1]:[0,-1,-1]}if(i){var F=e[0]||{},R=F.tags,V=void 0===R?[]:R;a=V&&V.length>0?[0,0,-1]:[0,-1,-1],this.toast({message:"该商品已售罄"})}return a}}};module.exports=function(e){var t=e.data;return e.data=Object.assign(t,c),Object.assign(e,d.methods),e};
},{isPage:false,isComponent:false,currentFile:'sub-trade/restaurant/js/tab-goods.js'});$gwx16_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_0 || [];
function gz$gwx16_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cat-item flex-center'])
Z([[6],[[7],[3,'item']],[3,'big_pic_url']])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([[7],[3,'count']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_0=true;
var x=['./sub-trade/restaurant/category/category.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_0_1()
var cF=_n('view')
_rz(z,cF,'class',0,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,1,e,s,gg)){hG.wxVkey=1
}
else{hG.wxVkey=2
var oH=_v()
_(hG,oH)
if(_oz(z,2,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
}
hG.wxXCkey=1
_(r,cF)
var fE=_v()
_(r,fE)
if(_oz(z,3,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-trade/restaurant/category/category.wxml'] = [$gwx16_XC_0, './sub-trade/restaurant/category/category.wxml'];else __wxAppCode__['sub-trade/restaurant/category/category.wxml'] = $gwx16_XC_0( './sub-trade/restaurant/category/category.wxml' );
	;__wxRoute = "sub-trade/restaurant/category/category";__wxRouteBegin = true;__wxAppCurrentFile__="sub-trade/restaurant/category/category.js";define("sub-trade/restaurant/category/category.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../adapter/index.js"),t={properties:{index:{type:Number,value:0},activeTypeIndex:{type:Number,value:0},item:{type:Object,value:{}},count:{type:Number,value:0},spuRecycleViewTop:{type:Number,value:0}},ready:function(){var t=this,r=(0,e.getStore)().getState().wx,i=(void 0===r?{}:r).windowHeight,s=this.properties,o=s.index,a=s.spuRecycleViewTop;this.hasViewedCategoryItems=!1,wx.createIntersectionObserver&&(this._observer=wx.createIntersectionObserver(this),this._observer.relativeToViewport().observe(".cat-item",(function(e){var r=e.boundingClientRect.top;t.hasViewedCategoryItems||r<a-5||r>=i||(t.triggerEvent("firstCategoryView",{index:o}),t.hasViewedCategoryItems=!0,t._observer&&t._observer.disconnect())})))}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component(t);
},{isPage:false,isComponent:true,currentFile:'sub-trade/restaurant/category/category.js'});require("sub-trade/restaurant/category/category.js");$gwx16_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_1 || [];
function gz$gwx16_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'toast']],[3,'message']])
Z([[6],[[7],[3,'toast']],[3,'show']])
Z([3,'wrapper'])
Z([3,'wrapper-header-con'])
Z([3,'onShareCardBtnClick'])
Z([3,'handleNavBackClick'])
Z([3,'handleSetStatusBarAndNavHeight'])
Z([3,'false'])
Z([3,'space-between'])
Z([3,'true'])
Z([[7],[3,'hasShareCardBtn']])
Z([3,'#fff'])
Z([[2,'?:'],[[2,'>'],[[2,'&&'],[[2,'>'],[[7],[3,'pageScrollTop']],[1,0]],[[2,'!'],[[7],[3,'pageScrollError']]]],[1,0]],[1,'white'],[1,'dark']])
Z([3,'clickSearchNavigator'])
Z([3,'search-wrapper'])
Z([[6],[[7],[3,'poiInfo']],[3,'is_show_scan_entrance']])
Z([3,'header-info'])
Z([[7],[3,'header_info_fix_style']])
Z([3,'header-info-txt'])
Z([[2,'>'],[[7],[3,'score']],[1,0]])
Z([3,'idx'])
Z([3,'itemLabel'])
Z([[7],[3,'poi_label']])
Z([[2,'&&'],[[2,'||'],[[6],[[7],[3,'itemLabel']],[3,'img_url']],[[6],[[7],[3,'itemLabel']],[3,'label_url']]],[[2,'==='],[[7],[3,'idx']],[1,0]]])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'act_label_info']],[[2,'>'],[[6],[[6],[[7],[3,'poiInfo']],[3,'act_label_info']],[3,'length']],[1,0]]],[[2,'&&'],[[2,'&&'],[[7],[3,'hasLogin']],[[2,'==='],[[7],[3,'new_user_act_coupon_style']],[1,2]]],[[7],[3,'newUserCouponTip']]]])
Z([3,'modalChange'])
Z([[2,'?:'],[[7],[3,'matchAB']],[1,'header-discount-new'],[1,'header-discount']])
Z(z[9])
Z([3,'active'])
Z([[7],[3,'tags_top_fix_style']])
Z([3,'header-discount-wrapper'])
Z([3,'headerDiscountWrapper'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasLogin']],[[2,'==='],[[7],[3,'new_user_act_coupon_style']],[1,2]]],[[7],[3,'newUserCouponTip']]])
Z([[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'act_label_info']],[[2,'>'],[[6],[[6],[[7],[3,'poiInfo']],[3,'act_label_info']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'matchAB']],[[6],[[7],[3,'poiInfo']],[3,'dynamic_short_label_json_list']]],[[6],[[6],[[7],[3,'poiInfo']],[3,'dynamic_short_label_json_list']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'dynamic_short_label_json_list']],[[6],[[6],[[7],[3,'poiInfo']],[3,'dynamic_short_label_json_list']],[3,'length']]])
Z(z[25])
Z([3,'handleTagClick'])
Z([3,'500'])
Z([[6],[[7],[3,'poiInfo']],[3,'dynamic_short_label_json_list']])
Z([3,'1'])
Z([1,true])
Z(z[20])
Z([3,'item'])
Z([[6],[[7],[3,'poiInfo']],[3,'act_label_info']])
Z(z[20])
Z([[6],[[7],[3,'item']],[3,'content']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasLogin']],[[2,'==='],[[7],[3,'new_user_act_coupon_style']],[1,1]]],[[7],[3,'newUserCouponTip']]])
Z([3,'newUserCouponModuleShow'])
Z([3,'onClickNewUserCouponTag'])
Z([[7],[3,'newUserCouponTip']])
Z([3,'poi-top'])
Z([[7],[3,'modalShown']])
Z([a,[3,'shop-layer '],[[7],[3,'headerInfoAnimation']]])
Z([a,[3,'tab-wraper '],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'poiInfo']],[3,'friend_assistance']],[[6],[[7],[3,'poiInfo']],[3,'friend_help_coupon_tab']]],[1,''],[1,'singleTab']]])
Z([[6],[[7],[3,'poiInfo']],[3,'friend_assistance']])
Z([[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'friend_help_coupon_tab']],[[2,'==='],[[6],[[6],[[7],[3,'poiInfo']],[3,'friend_help_coupon_tab']],[3,'is_show_tab']],[1,1]]])
Z([[2,'!=='],[[7],[3,'actTabIndex']],[1,0]])
Z([[7],[3,'showLoading']])
Z([3,'shop-layer-content'])
Z([[2,'&&'],[[7],[3,'hasLogin']],[[7],[3,'newUserCouponTip']]])
Z([3,'newUserCouponModalShow'])
Z([3,'onClickNewUserCouponModal'])
Z(z[50])
Z([3,'coupon-top'])
Z([[9],[[9],[[8],'poi_coupon_list',[[7],[3,'couponList']]],[[8],'waitCouponStatus',[[7],[3,'waitCouponStatus']]]],[[8],'needLoading',[1,true]]])
Z([3,'coupons-details'])
Z([[6],[[6],[[7],[3,'poiInfo']],[3,'discounts2']],[3,'length']])
Z([[6],[[7],[3,'poiInfo']],[3,'discounts2']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[6],[[7],[3,'item']],[3,'icon_url']])
Z([[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'poi_service_label']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'poiInfo']],[3,'poi_service_label']],[3,'service_label']],[3,'length']],[1,0]]])
Z([[6],[[6],[[7],[3,'poiInfo']],[3,'poi_service_label']],[3,'service_label']])
Z([3,'index'])
Z([3,'onClickPoiService'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'label_type']],[1,2]])
Z([3,'friendAssistanceClick'])
Z([3,'friendAssistanceShow'])
Z(z[55])
Z([3,'restaurant'])
Z([3,'assist-coupon shop-layer-content'])
Z([[2,'!=='],[[7],[3,'actTabIndex']],[1,2]])
Z([3,'main,sub_meituan,sub_waimai'])
Z(z[73])
Z([3,'couponItem'])
Z([[7],[3,'friend_coupon_list']])
Z(z[73])
Z([[8],'couponItem',[[7],[3,'couponItem']]])
Z([3,'assist-coupon'])
Z(z[58])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_1=true;
var x=['./sub-trade/restaurant/header-v2/header-v2.wxml','../../../components/coupons-details/coupons-details.wxml','./assist-coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_1_1()
var oJ=e_[x[0]].i
_ai(oJ,x[1],e_,x[0],1,1)
_ai(oJ,x[2],e_,x[0],1,73)
var aL=_mz(z,'toast',['message',0,'show',1],[],e,s,gg)
_(r,aL)
var tM=_n('view')
_rz(z,tM,'class',2,e,s,gg)
var bO=_n('view')
_rz(z,bO,'class',3,e,s,gg)
var oP=_mz(z,'sg-custom-nav',['bind:handClickShareBtn',4,'bind:handleNavBackClick',1,'bind:handleSetStatusBarAndNavHeight',2,'isShowTitle',3,'justifyContent',4,'shareBtn',5,'showRedBag',6,'textColor',7,'theme',8],[],e,s,gg)
var xQ=_mz(z,'navigator',['bindtap',13,'class',1],[],e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,15,e,s,gg)){oR.wxVkey=1
}
oR.wxXCkey=1
_(oP,xQ)
_(bO,oP)
var fS=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var hU=_n('view')
_rz(z,hU,'class',18,e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,19,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(hU,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_v()
_(t1,b3)
if(_oz(z,23,aZ,lY,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
return t1
}
cW.wxXCkey=2
_2z(z,22,oX,e,s,gg,cW,'itemLabel','idx','')
oV.wxXCkey=1
_(fS,hU)
var cT=_v()
_(fS,cT)
if(_oz(z,24,e,s,gg)){cT.wxVkey=1
var o4=_mz(z,'view',['catchtap',25,'class',1,'data-isDiscount',2,'data-type',3,'style',4],[],e,s,gg)
var x5=_mz(z,'view',['class',30,'id',1],[],e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,32,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(x5,f7)
if(_oz(z,33,e,s,gg)){f7.wxVkey=1
var c8=_v()
_(f7,c8)
if(_oz(z,34,e,s,gg)){c8.wxVkey=1
var h9=_v()
_(c8,h9)
if(_oz(z,35,e,s,gg)){h9.wxVkey=1
var o0=_mz(z,'sg-dynamic-tag',['bind:onDynamicRowClick',36,'bind:onDynamicTagClick',1,'containerWidth',2,'dynamicTags',3,'extra',4,'singleLine',5],[],e,s,gg)
_(h9,o0)
}
h9.wxXCkey=1
h9.wxXCkey=3
}
else{c8.wxVkey=2
var cAB=_v()
_(c8,cAB)
var oBB=function(aDB,lCB,tEB,gg){
var bGB=_v()
_(tEB,bGB)
if(_oz(z,46,aDB,lCB,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
return tEB
}
cAB.wxXCkey=2
_2z(z,44,oBB,e,s,gg,cAB,'item','idx','idx')
}
c8.wxXCkey=1
c8.wxXCkey=3
}
o6.wxXCkey=1
f7.wxXCkey=1
f7.wxXCkey=3
_(o4,x5)
_(cT,o4)
}
cT.wxXCkey=1
cT.wxXCkey=3
_(bO,fS)
_(tM,bO)
var eN=_v()
_(tM,eN)
if(_oz(z,47,e,s,gg)){eN.wxVkey=1
var oHB=_mz(z,'coupon-new-user',['bind:newUserCouponModuleShow',48,'bind:onClickNewUserCoupon',1,'newUserCouponTip',2,'posType',3],[],e,s,gg)
_(eN,oHB)
}
eN.wxXCkey=1
eN.wxXCkey=3
_(r,tM)
var lK=_v()
_(r,lK)
if(_oz(z,52,e,s,gg)){lK.wxVkey=1
var xIB=_n('view')
_rz(z,xIB,'class',53,e,s,gg)
var oJB=_n('view')
_rz(z,oJB,'class',54,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,55,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,56,e,s,gg)){cLB.wxVkey=1
}
fKB.wxXCkey=1
cLB.wxXCkey=1
_(xIB,oJB)
var hMB=_n('view')
_rz(z,hMB,'hidden',57,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,58,e,s,gg)){oNB.wxVkey=1
}
var cOB=_mz(z,'scroll-view',['scrollY',-1,'class',59],[],e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,60,e,s,gg)){oPB.wxVkey=1
var tSB=_mz(z,'coupon-new-user',['bind:newUserCouponModuleShow',61,'bind:onClickNewUserCoupon',1,'newUserCouponTip',2,'posType',3],[],e,s,gg)
_(oPB,tSB)
}
var eTB=_v()
_(cOB,eTB)
var bUB=_oz(z,66,e,s,gg)
var oVB=_gd(x[0],bUB,e_,d_)
if(oVB){
var xWB=_1z(z,65,e,s,gg) || {}
var cur_globalf=gg.f
eTB.wxXCkey=3
oVB(xWB,xWB,eTB,gg)
gg.f=cur_globalf
}
else _w(bUB,x[0],1,6928)
var lQB=_v()
_(cOB,lQB)
if(_oz(z,67,e,s,gg)){lQB.wxVkey=1
var oXB=_v()
_(lQB,oXB)
var fYB=function(h1B,cZB,o2B,gg){
var o4B=_v()
_(o2B,o4B)
if(_oz(z,70,h1B,cZB,gg)){o4B.wxVkey=1
}
o4B.wxXCkey=1
return o2B
}
oXB.wxXCkey=2
_2z(z,68,fYB,e,s,gg,oXB,'item','index','{{item.type}}')
}
var aRB=_v()
_(cOB,aRB)
if(_oz(z,71,e,s,gg)){aRB.wxVkey=1
var l5B=_v()
_(aRB,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_n('view')
_rz(z,xAC,'catchtap',74,e8B,t7B,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,75,e8B,t7B,gg)){oBC.wxVkey=1
}
oBC.wxXCkey=1
_(b9B,xAC)
return b9B
}
l5B.wxXCkey=2
_2z(z,72,a6B,e,s,gg,l5B,'item','index','index')
}
oPB.wxXCkey=1
oPB.wxXCkey=3
lQB.wxXCkey=1
aRB.wxXCkey=1
_(hMB,cOB)
oNB.wxXCkey=1
_(xIB,hMB)
var fCC=_mz(z,'friendAssistance',['bind:friendAssistanceClick',76,'bind:friendAssistanceShow',1,'friendAssistance',2,'type',3],[],e,s,gg)
_(xIB,fCC)
var cDC=_mz(z,'view',['class',80,'hidden',1,'packageType',2],[],e,s,gg)
var oFC=_v()
_(cDC,oFC)
var cGC=function(lIC,oHC,aJC,gg){
var eLC=_v()
_(aJC,eLC)
var bMC=_oz(z,88,lIC,oHC,gg)
var oNC=_gd(x[0],bMC,e_,d_)
if(oNC){
var xOC=_1z(z,87,lIC,oHC,gg) || {}
var cur_globalf=gg.f
eLC.wxXCkey=3
oNC(xOC,xOC,eLC,gg)
gg.f=cur_globalf
}
else _w(bMC,x[0],1,9027)
return aJC
}
oFC.wxXCkey=2
_2z(z,85,cGC,e,s,gg,oFC,'couponItem','index','index')
var hEC=_v()
_(cDC,hEC)
if(_oz(z,89,e,s,gg)){hEC.wxVkey=1
}
hEC.wxXCkey=1
_(xIB,cDC)
_(lK,xIB)
}
lK.wxXCkey=1
lK.wxXCkey=3
oJ.pop()
oJ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-trade/restaurant/header-v2/header-v2.wxml'] = [$gwx16_XC_1, './sub-trade/restaurant/header-v2/header-v2.wxml'];else __wxAppCode__['sub-trade/restaurant/header-v2/header-v2.wxml'] = $gwx16_XC_1( './sub-trade/restaurant/header-v2/header-v2.wxml' );
	;__wxRoute = "sub-trade/restaurant/header-v2/header-v2";__wxRouteBegin = true;__wxAppCurrentFile__="sub-trade/restaurant/header-v2/header-v2.js";define("sub-trade/restaurant/header-v2/header-v2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var i=require("../../../@babel/runtime/helpers/typeof"),n=e(require("../../../components/coupons-details/index.js")),r=require("../../../adapter/index.js"),s=e(require("../../../utils/image-scale.js")),u=require("../../../api/index.js"),c=require("../../../utils/timeTool.js"),p=e(require("../../../utils/business/errorInfoReport.js")),l=require("./magic-coupon/header-magic-coupon-behavior.js"),_=require("../../../api/analytics.js").event,d=require("../../../utils/ipx.js"),h=require("../../../constants.js"),v=h.URL_PREFIX,f=h.ANTI_SPIDER_PRELOGIN,b=require("../../../utils/get-poi-id.js"),m=r.wxAPI.navigateTo,g=3,w=5,C={1:"free",2:"Ongoing",3:"success",4:"fail0",5:"fail1"},I={1:"free_button",2:"share_button",3:"success",4:"fail"},S={behaviors:[n.default,l.RestaurantMagicCouponBehavior],properties:{poiInfo:{type:Object,value:{},observer:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1?arguments[1]:void 0,a=e?e.pic_url:null;a&&this.setData({"poiInfo.picUrl":(0,s.default)(a,0,0,"o")||"https://p0.meituan.net/travelcube/0c6288462af86b23ea4066a051b3677e3102.png"}),e&&e.id&&e.id!==(t||{}).id&&this.update(),this.handleNewUserDiscount(e)}},handlePoiCouponUpdate:{type:Boolean,default:!1,observer:function(){this.handlePoiCoupon()}},matchAB:{type:Boolean,default:!1},drugMSCABstid:{type:String,default:""},hasShareCardBtn:{type:Boolean,default:!1},lxparams:{type:Object,default:{}},pageScrollTop:{type:Number,value:0},pageScrollError:{type:Boolean,value:!1},isGatherPoi:{type:Boolean,value:!1}},pageLifetimes:{show:function(){var e=this.data,t=e.modalShown,a=e.friend_coupon_list;t&&a.length&&this.getFriendCoupon()}},data:{isIpx:d(),modalShown:!1,headerInfoAnimation:"",service_label:[],score:0,searchUrl:"".concat(v,"/package/shop-inner-search/shop-inner-search"),couponStatus:"no",maxCouponValue:0,is_favorite:0,actTabIndex:0,friend_assistance_title:[],newUserCouponTip:null,mainHeaderClass:null,from:"restaurant",friend_coupon_list:[],showLoading:!1},created:function(){this.pageName="restaurant"},detached:function(){c.interval.clearInterval(this.countNewUserCouponTimer)},observers:{"poiInfo, hasShareCardBtn":function(e,t){e&&t&&this._lxShareCardBtnView()}},methods:{onShowSwitchPoi:function(){this.triggerEvent("onShowSwitchPoi")},handleNewUserDiscount:function(e){var t=this;if(e&&"object"===i(e)&&e.poi_coupon&&e.poi_coupon.coupon_list){var a=e.poi_coupon,o=a.coupon_list,n=a.new_user_act_coupon_style,s=a.additional_info,u=null,c=[];o.forEach((function(e){e&&(2e3===e.coupon_type?(u=e)&&s&&(u.exp_info=s):c.push(e))}));var p=(0,r.getStore)().getState().user.token,l=null;p&&1===n&&u&&(l="main-header-height"),this.setData({newUserCouponTip:u,mainHeaderClass:l,couponList:c,new_user_act_coupon_style:n||null,hasLogin:!!p},(function(){t.triggerEvent("handleSetNewCouponStatus",{showNewCoupon:t.data.hasLogin&&1===t.data.new_user_act_coupon_style&&t.data.newUserCouponTip})})),u&&(u.countTime=u.etime-Math.floor((new Date).valueOf()/1e3),this.countNewUserCouponTimeFunc())}},isNewUserCouponShow:function(){return this.hasLogin&&1===this.data.new_user_act_coupon_style&&this.data.newUserCouponTip},countNewUserCouponTimeFunc:function(){var e=this;c.interval.clearInterval(this.countNewUserCouponTimer);var t=this.data.newUserCouponTip;!t||t.countTime<=0||1!==t.coupon_status||(this.countNewUserCouponTimer=null,this.countNewUserCouponTimer=c.interval.setInterval((function(){if(e.data.newUserCouponTip){var t=e.data.newUserCouponTip.countTime;t>0?e.setData({"newUserCouponTip.countTime":t-1}):(c.interval.clearInterval(e.countNewUserCouponTimer),e.countNewUserCouponTimer=null,e.setData({newUserCouponTip:null}))}else c.interval.clearInterval(e.countNewUserCouponTimer),e.countNewUserCouponTimer=null}),1e3))},_lxNewUerCouponData:function(e,t){var a=this.data,o=a.new_user_act_coupon_style,i=a.newUserCouponTip||{},n=i.coupon_id,r=i.coupon_value,s=i.coupon_status,u=i.coupon_type,c=i.limit_price_value,p=this.data.poiInfo,l=p.id,_=p.poi_id_str;return{event_type:e,val_bid:t,val_lab:{coupon_threshold:c,custom:{coupon_id:n,coupon_type:u,coupon_amount:r,status:s,type:o,poi_id:b(l,_)}}}},newUserCouponModuleShow:function(){_(this._lxNewUerCouponData("view","b_waimai_4989mrx1_mv"))},onClickNewUserCouponTag:function(e){var t=e.detail,a=(void 0===t?{}:t).coupon;_(this._lxNewUerCouponData("click","b_waimai_4989mrx1_mc")),this.updateNewUserCouponStatus(a)},updateNewUserCouponStatus:function(e){var t=this,a=this.data.newUserCouponTip;if(a){var i=(a.exp_info||{}).randomMoneyCouponGroup,n=["A","B","C","D"].includes(i)&&1===e.coupon_status,r=[1,2,3,4,5,6,7,8,5].sort((function(){return.5-Math.random()}));r.push(e.coupon_value),this.setData({newUserCouponTip:o(o(o({},a),e),{},{countTime:e.etime-Math.floor((new Date).valueOf()/1e3),scrollAnimation:{show:n,valueData:r}})},(function(){t.countNewUserCouponTimeFunc()}))}},newUserCouponModalShow:function(){_(this._lxNewUerCouponData("view","b_waimai_newercoupon_mv"))},onClickNewUserCouponModal:function(e){var t=e.detail,a=(void 0===t?{}:t).coupon;_(this._lxNewUerCouponData("click","b_waimai_newercoupon_mc")),this.updateNewUserCouponStatus(a)},handlePoiCoupon:function(){try{var e=(this.data.poiInfo||{}).poi_coupon;this.handleNewUserDiscount(this.data.poiInfo);var t=[],a=0,o="no",i=0;if(e&&e.coupon_list&&e.coupon_list.length>0){e.coupon_list.forEach((function(e){0===e.coupon_status?t.push(e):1===e.coupon_status&&(t.push(e),a+=1);var o=e.coupon_value-0;i=o>i?o:i}));var n=t.length;n>0&&a===n?(o="got",this._lxCouponButtonView()):n>0&&a<n?(o="get",this._lxCouponButtonView()):o="no"}else o="no";var s=(0,r.getStore)().getState().user.token;this.setData({couponStatus:o,maxCouponValue:i,hasLogin:!!s})}catch(e){p.default.reportErrorInfo("sg-header-v2-handlePoiCoupon-error",e)}},update:function(){var e=this.data.poiInfo,t=e.id,a=e.poi_id_str,o=e.is_favorite;e.act_label_info&&e.act_label_info.length>0&&_({event_type:"view",val_bid:"b_gqenn3it",val_lab:{poi_id:b(t,a)}});var i=[];e.poi_service_label&&e.poi_service_label.service_label&&(i=e.poi_service_label.service_label);var n=e.poi_label_new&&e.poi_label_new.labels?e.poi_label_new.labels:[],s=e.poi_label&&e.poi_label.labels?e.poi_label.labels:[];this.setData({poi_label:n.concat(s),service_label:i,score:e.score.toFixed(1),is_favorite:o});var u=(0,r.getStore)().getState().poi.data.container_template.code;_({event_type:"view",val_bid:"b_rotmq7vy",val_lab:{poi_id:b(t,a),container_type:u}})},clickCollection:function(){var e=this;return a(t().mark((function a(){var o,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,!e.data.is_favorite){t.next=11;break}return _({event_type:"click",val_bid:"b_waimai_qfbdtr1v_mc",val_lab:{poi_id:b(e.data.poiInfo&&e.data.poiInfo.id,e.data.poiInfo&&e.data.poiInfo.poi_id_str)}}),t.next=5,(0,u.poiCollectionCancel)({wm_poi_id:e.data.poiInfo&&e.data.poiInfo.id,poi_id_str:e.data.poiInfo&&e.data.poiInfo.poi_id_str});case 5:e.setData({is_favorite:!1,toast:{show:!0,message:"已取消，无法在我的->收藏里找到我哦 ～"}}),o=e.data.poiInfo&&e.data.poiInfo.id,i=e.data.poiInfo&&e.data.poiInfo.poi_id_str,r.Storage.setStorageSync("cancel-collection",o&&-100!==o?o:i),t.next=16;break;case 11:return _({event_type:"click",val_bid:"b_waimai_ycjhqri0_mc",val_lab:{poi_id:b(e.data.poiInfo&&e.data.poiInfo.id,e.data.poiInfo&&e.data.poiInfo.poi_id_str)}}),t.next=14,(0,u.poiCollectionAdd)({wm_poi_id:e.data.poiInfo&&e.data.poiInfo.id,poi_id_str:e.data.poiInfo&&e.data.poiInfo.poi_id_str});case 14:e.setData({is_favorite:!0,toast:{show:!0,message:"已收藏，可以在我的->收藏里找到我哦 ～"}}),r.Storage.setStorageSync("cancel-collection","");case 16:t.next=25;break;case 18:if(t.prev=18,t.t0=t.catch(0),p.default.reportErrorInfo("sg-header-v2-clickCollection-error",t.t0),!t.t0||401!==t.t0.code){t.next=24;break}return(0,r.Login)({type:1,login_entry:1,afterLoginAction:f}),t.abrupt("return");case 24:e.setData({toast:{show:!0,message:t.t0.msg||"请求异常，请稍后重试"}});case 25:case"end":return t.stop()}}),a,null,[[0,18]])})))()},lxtabView:function(){var e=this.data.poiInfo&&this.data.poiInfo.id,t=this.data.poiInfo&&this.data.poiInfo.poi_id_str;_({event_type:"view",val_bid:"b_waimai_otxs3iuj_mv",val_lab:{poi_id:b(e,t),tab_code:1}}),_({event_type:"view",val_bid:"b_waimai_otxs3iuj_mv",val_lab:{poi_id:b(e,t),tab_code:2}})},modalChange:function(e){var t=e.currentTarget.dataset.type||"",a=this.data.poiInfo&&this.data.poiInfo.id,i=this.data.poiInfo&&this.data.poiInfo.poi_id_str;if("active"===t&&_({event_type:"click",val_bid:"b_bfjnoiy5",val_lab:{poi_id:b(a,i)}}),"coupons"===t&&_({event_type:"click",val_bid:"b_vm498o48",val_lab:{poi_id:b(a,i)}}),!this.data.modalShown){this.lxtabView();var n=this.data.poiInfo;if(0===this.data.actTabIndex){this.lxCouponsModuleView();var r={};if(n&&n.poi_coupon&&n.poi_coupon.extend_info){var s=n.poi_coupon.extend_info;r.rankTraceIdV2=s.rank_trace_id,r.rankExtendV2=s.rank_extend}_({event_type:"view",val_bid:"b_7dqyqmcp",val_lab:o(o({},r),{},{poi_id:b(a,i)})})}n.friend_help_coupon_tab&&1===n.friend_help_coupon_tab.is_show_tab&&this.getFriendCoupon(),this.setData({modalShown:!0,headerInfoAnimation:"closeCouponAnimationClass"})}},modalClose:function(){var e=this;this.setData({headerInfoAnimation:"openCouponAnimationClass",showLoading:!1},(function(){setTimeout((function(){e.setData({modalShown:!1,actTabIndex:0})}),200)}))},friendAssistanceShow:function(){var e=this.data.poiInfo||{},t=e.id,a=e.poi_id_str,o=e.friend_assistance;_({event_type:"view",val_bid:"b_waimai_zg96b2c3_mv",val_lab:{poi_id:b(t,a),activity_id:o.activity_id,tab_code:2}})},friendAssistanceClick:function(){var e=this.data.poiInfo||{},t=e.id,a=e.poi_id_str,o=e.friend_assistance;_({event_type:"click",val_bid:"b_waimai_zg96b2c3_mc",val_lab:{activity_id:o.activity_id,poi_id:b(t,a),tab_code:2}});var i=o.url.indexOf("http")>-1;m({url:i?"/pages/web-view/web-view?redirectUrl=".concat(encodeURIComponent(o.url)):o.url,notNeedAdapter:!1})},onClickPoiService:function(e){2===e.target.dataset.type&&r.eventBus.fire("alert",{title:"极速退款规则说明",messagelist:["1. 极速退款是商家为用户提供的退款权益，用户可在骑手服务/商家配送前使用该权益","2. 选择极速退款后无需商家同意即可直接退款至您的支付账户","3. 用户每周享有2次极速退款权益。如有刷单、恶意退款等行为将取消极速退款权益","4. 仅全单退款且金额少于200元的在线支付订单可使用极速退款权益","5. 如有其它问题，请咨询客服，美团保留法律允许范围内的活动解释权"],textOK:"知道了"})},navigateToTabs:function(){var e=this.data.poiInfo||{},t=e.id,a=e.poi_id_str,o=void 0===a?"":a,i=e.name,n=e.buz_type;m({url:"/sub-restaurant/restaurant-tabs/restaurant-tabs?poi_id=".concat(t,"&poi_id_str=").concat(o,"&name=").concat(i,"&buz_type=").concat(n,"&source_BU=")})},goToRestaurantInfo:function(){var e=this.data.poiInfo||{},t=e.id,a=e.poi_id_str,o=void 0===a?"":a,i=e.name,n=e.buz_type;_({event_type:"click",val_bid:"b_4nomhc0x",val_lab:{poi_id:b(t,o)}}),m({url:"/sub-restaurant/restaurant-tabs/restaurant-tabs?poi_id=".concat(t,"&poi_id_str=").concat(o,"&name=").concat(i,"&panelIndex=1&buz_type=").concat(n,"&source_BU=")})},clickSearchNavigator:function(){var e=this.data.poiInfo&&this.data.poiInfo.poi_id_str,t=(this.data.poiInfo||{}).buz_type,a=getApp().___source_BU||"",o="/package/shop-inner-search/shop-inner-search?poi_id=".concat(this.data.poiInfo&&this.data.poiInfo.id,"&poi_id_str=").concat(e||"","&source_BU=").concat(a,"&buz_type=").concat(t);m({url:o,isPreLoad:!0});var i=getCurrentPages(),n=i[i.length-1]||{};n.preloadTrigger&&n.preloadTrigger({url:this.data.searchUrl});var s=(0,r.getStore)().getState().poi,u=s.data.container_template.code,c=s.id,p=s.poi_id_str;_({event_type:"click",val_bid:"b_610oD",val_lab:{poi_id:b(c,void 0===p?"":p),container_type:u}})},_lxCouponButtonView:function(){var e=this.data.poiInfo&&this.data.poiInfo.id,t=this.data.poiInfo&&this.data.poiInfo.poi_id_str;_({event_type:"view",val_bid:"b_v593m04z",val_lab:{poi_id:b(e,t||"")}})},onClickPanelHeader:function(e){var t=e.target.dataset,a=this.data.poiInfo&&this.data.poiInfo.id,o=this.data.poiInfo&&this.data.poiInfo.poi_id_str;this.setData({actTabIndex:Number(t.index)}),_({event_type:"click",val_bid:"b_waimai_otxs3iuj_mc",val_lab:{poi_id:b(a,o||""),tab_code:Number(t.index)+1}})},getFriendCoupon:function(){var e=this;return a(t().mark((function a(){var o,i,n,r,s,c,l,_;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.onGetCoupon){t.next=2;break}return t.abrupt("return");case 2:return e.onGetCoupon=!0,t.prev=3,o=e.data.poiInfo,i=o&&o.id,n=o&&o.poi_id_str,t.next=9,(0,u.friendCoupon)({wm_poi_id:i,poi_id_str:n,page_source:2});case 9:r=t.sent,s=r.friend_coupon_list,c=void 0===s?[]:s,l=r.extend_info,_=void 0===l?{}:l,p.default.raptorSetMetric("SGWXCouponFloatAPIRequestSuccess",1),c.forEach((function(e,t){e.lxLab={poi_id:b(i,n||""),activity_id:e.activity_uuid,coupon_id:e.coupon_id,list_goods_position:t,progress_state:C[e.friend_coupon_status],source_from:"store",channel_id:"store",task_id:e.team_id||"-999",activity_user_type:"owner",rankTraceId:_.rank_trace_id}})),c.length&&e.setData({friend_coupon_list:c},(function(){p.default.raptorSetMetric("SGWXCouponFloatRenderSuccess",1)})),t.next=22;break;case 19:t.prev=19,t.t0=t.catch(3),t.t0&&t.t0.code?p.default.raptorSetMetric("SGWXCouponFloatAPIRequestFail",1,{code:t.t0.code,message:t.t0.message}):p.default.reportErrorInfo("sg-couponFloatAPI-error",t.t0);case 22:return t.prev=22,e.onGetCoupon=!1,t.finish(22);case 25:case"end":return t.stop()}}),a,null,[[3,19,22,25]])})))()},onScan:function(){var e=this.data.poiInfo&&this.data.poiInfo.id,t=this.data.poiInfo&&this.data.poiInfo.poi_id_str;_({event_type:"click",val_bid:"b_waimai_d1uasick_mc",val_lab:{poi_id:b(e,t||"")}}),this.triggerEvent("onScan")},handleTagClick:function(e){this.triggerEvent("onClickTag",e.detail)},_lxShareCardBtnClick:function(){this._lxShareCardBtnReport("click","b_waimai_etbg8xga_mc")},_lxShareCardBtnView:function(){this._lxShareCardBtnReport("view","b_waimai_etbg8xga_mv")},_lxShareCardBtnReport:function(e,t){var a=this.data.poiInfo&&this.data.poiInfo.id,i=this.data.poiInfo&&this.data.poiInfo.poi_id_str;_({event_type:e,val_bid:t,val_lab:o({poi_id:b(a,i)},this.properties.lxparams||{})})},onShareCardBtnClick:function(){this.triggerEvent("displayShareCard"),this._lxShareCardBtnClick()},onCountOver:function(){this.getFriendCoupon()},goShare:function(e){var t=e.currentTarget.dataset,a=t.bid,i=t.item,n=t.btntype;_({event_type:"click",val_bid:a,val_lab:o(o({},i.lxLab),{},{btn_type:n||I[i.friend_coupon_status]})}),this.needRefresh=!0},goJump:function(e){var t=e.currentTarget.dataset,a=t.bid,i=t.item,n=t.jumpSctive;_({event_type:"click",val_bid:a,val_lab:o({},i.lxLab)}),this.needRefresh=!0,i.friend_coupon_status===g&&n?i.scheme_url&&m({url:i.scheme_url}):i.share_act_url&&m({url:i.share_act_url})},goInvite:function(e){var i=this;return a(t().mark((function a(){var n,s,c,l,d,h,v,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.currentTarget.dataset,s=n.bid,c=n.item,l=n.btntype,_({event_type:"click",val_bid:s,val_lab:o(o({},c.lxLab),{},{btn_type:l||I[c.friend_coupon_status]})}),p.default.raptorSetMetric("SGWXCouponFloatClickStart",1),c.friend_coupon_status!==w){t.next=6;break}return p.default.raptorSetMetric("SGWXCouponFloatClickSuccess",1,{type:4}),t.abrupt("return");case 6:if(c.friend_coupon_status!==g){t.next=10;break}return i.goJump({currentTarget:{dataset:{bid:s,item:c,jumpSctive:!0}}}),p.default.raptorSetMetric("SGWXCouponFloatClickSuccess",1,{type:1}),t.abrupt("return");case 10:if(t.prev=10,!i.startTeaming){t.next=14;break}return p.default.raptorSetMetric("SGWXCouponFloatClickSuccess",1,{type:2}),t.abrupt("return");case 14:return i.startTeaming=!0,i.setData({showLoading:!0}),t.next=18,r.Jsguard.getFinger();case 18:if(t.t0=t.sent,t.t0){t.next=21;break}t.t0="";case 21:return d=t.t0,h={activityUuid:c.activity_uuid,fingerprint:d},t.next=25,(0,u.startModule)(h);case 25:i.needRefresh=!0,_({event_type:"click",val_bid:"b_waimai_vsme0o6s_mc",val_lab:o(o({},c.lxLab),{},{btn_type:"free_button"})}),m({url:"".concat(c.share_act_url,"&from=shareSuccess")}),p.default.raptorSetMetric("SGWXCouponFloatClickSuccess",1,{type:3}),t.next=36;break;case 31:t.prev=31,t.t1=t.catch(10),v=t.t1.code,f=t.t1.msg,i.setData({toast:{show:!0,message:f}}),v?p.default.raptorSetMetric("SGWXStartModuleFail",1,{code:v,msg:f}):p.default.reportErrorInfo("sg-header-v2-goInvite",t.t1);case 36:return t.prev=36,i.setData({showLoading:!1}),i.startTeaming=!1,t.finish(36);case 40:case"end":return t.stop()}}),a,null,[[10,31,36,40]])})))()},handleNavBackClick:function(){this.triggerEvent("handleNavBackClick")},handleSetStatusBarAndNavHeight:function(e){var t=this,a=(e.detail||{}).height;this.setData({statbarAndNavHeight:a||100},(function(){t.triggerEvent("handleSetStatusBarAndNavHeight",{height:a||100})}))}}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component(S);
},{isPage:false,isComponent:true,currentFile:'sub-trade/restaurant/header-v2/header-v2.js'});require("sub-trade/restaurant/header-v2/header-v2.js");$gwx16_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_2 || [];
function gz$gwx16_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'toast']],[3,'message']])
Z([[6],[[7],[3,'toast']],[3,'show']])
Z([3,'main-header'])
Z([3,'header-info'])
Z([[2,'>'],[[7],[3,'score']],[1,0]])
Z([3,'modalChange'])
Z([3,'header-info-txt'])
Z([3,'header-info-row'])
Z([3,'header-info-row-text'])
Z([[6],[[7],[3,'poiInfo']],[3,'delivery_time_tip']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'poi_label']],[[6],[[7],[3,'poi_label']],[1,0]]],[[6],[[6],[[7],[3,'poi_label']],[1,0]],[3,'label_text']]])
Z([[2,'&&'],[[7],[3,'service_label']],[[6],[[6],[[7],[3,'service_label']],[1,0]],[3,'label_text']]])
Z(z[9])
Z([[2,'==='],[[6],[[7],[3,'poiInfo']],[3,'delivery_type']],[1,1]])
Z([[7],[3,'hasShareCardBtn']])
Z(z[5])
Z([[2,'?:'],[[7],[3,'matchAB']],[1,'header-discount-new'],[1,'header-discount']])
Z([3,'true'])
Z([3,'active'])
Z([3,'header-discount-wrapper'])
Z([3,'headerDiscountWrapper'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasLogin']],[[2,'==='],[[7],[3,'new_user_act_coupon_style']],[1,2]]],[[7],[3,'newUserCouponTip']]])
Z([[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'act_label_info']],[[2,'>'],[[6],[[6],[[7],[3,'poiInfo']],[3,'act_label_info']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'matchAB']],[[6],[[7],[3,'poiInfo']],[3,'dynamic_short_label_json_list']]],[[6],[[6],[[7],[3,'poiInfo']],[3,'dynamic_short_label_json_list']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'dynamic_short_label_json_list']],[[6],[[6],[[7],[3,'poiInfo']],[3,'dynamic_short_label_json_list']],[3,'length']]])
Z(z[5])
Z([3,'handleTagClick'])
Z([3,'550'])
Z([[6],[[7],[3,'poiInfo']],[3,'dynamic_short_label_json_list']])
Z([3,'1'])
Z([1,true])
Z([3,'idx'])
Z([3,'item'])
Z([[6],[[7],[3,'poiInfo']],[3,'act_label_info']])
Z(z[31])
Z([[6],[[7],[3,'item']],[3,'content']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasLogin']],[[2,'==='],[[7],[3,'new_user_act_coupon_style']],[1,1]]],[[7],[3,'newUserCouponTip']]])
Z([3,'newUserCouponModuleShow'])
Z([3,'onClickNewUserCouponTag'])
Z([[7],[3,'newUserCouponTip']])
Z([3,'poi-top'])
Z([3,'header-search'])
Z([3,'clickSearchNavigator'])
Z([3,'search-wrapper'])
Z([[6],[[7],[3,'poiInfo']],[3,'is_show_scan_entrance']])
Z([[2,'!=='],[[7],[3,'couponStatus']],[1,'no']])
Z([[7],[3,'modalShown']])
Z([a,[3,'shop-layer '],[[7],[3,'headerInfoAnimation']]])
Z([a,[3,'tab-wraper '],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'poiInfo']],[3,'friend_assistance']],[[6],[[7],[3,'poiInfo']],[3,'friend_help_coupon_tab']]],[1,''],[1,'singleTab']]])
Z([[6],[[7],[3,'poiInfo']],[3,'friend_assistance']])
Z([[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'friend_help_coupon_tab']],[[2,'==='],[[6],[[6],[[7],[3,'poiInfo']],[3,'friend_help_coupon_tab']],[3,'is_show_tab']],[1,1]]])
Z([[2,'!=='],[[7],[3,'actTabIndex']],[1,0]])
Z([[7],[3,'showLoading']])
Z([3,'shop-layer-content'])
Z([[2,'&&'],[[7],[3,'hasLogin']],[[7],[3,'newUserCouponTip']]])
Z([3,'newUserCouponModalShow'])
Z([3,'onClickNewUserCouponModal'])
Z(z[39])
Z([3,'coupon-top'])
Z([[9],[[9],[[8],'poi_coupon_list',[[7],[3,'couponList']]],[[8],'waitCouponStatus',[[7],[3,'waitCouponStatus']]]],[[8],'needLoading',[1,true]]])
Z([3,'coupons-details'])
Z([[6],[[6],[[7],[3,'poiInfo']],[3,'discounts2']],[3,'length']])
Z([[6],[[7],[3,'poiInfo']],[3,'discounts2']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[6],[[7],[3,'item']],[3,'icon_url']])
Z([[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'poi_service_label']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'poiInfo']],[3,'poi_service_label']],[3,'service_label']],[3,'length']],[1,0]]])
Z([[6],[[6],[[7],[3,'poiInfo']],[3,'poi_service_label']],[3,'service_label']])
Z([3,'index'])
Z([3,'onClickPoiService'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'label_type']],[1,2]])
Z([3,'friendAssistanceClick'])
Z([3,'friendAssistanceShow'])
Z(z[49])
Z([3,'restaurant'])
Z([3,'assist-coupon shop-layer-content'])
Z([[2,'!=='],[[7],[3,'actTabIndex']],[1,2]])
Z([3,'main,sub_meituan,sub_waimai'])
Z(z[67])
Z([3,'couponItem'])
Z([[7],[3,'friend_coupon_list']])
Z(z[67])
Z([[8],'couponItem',[[7],[3,'couponItem']]])
Z([3,'assist-coupon'])
Z(z[52])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_2=true;
var x=['./sub-trade/restaurant/header/header.wxml','../../../components/coupons-details/coupons-details.wxml','./assist-coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_2_1()
var fQC=e_[x[0]].i
_ai(fQC,x[1],e_,x[0],1,1)
_ai(fQC,x[2],e_,x[0],1,73)
var hSC=_mz(z,'toast',['message',0,'show',1],[],e,s,gg)
_(r,hSC)
var oTC=_n('view')
_rz(z,oTC,'class',2,e,s,gg)
var oVC=_n('view')
_rz(z,oVC,'class',3,e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,4,e,s,gg)){lWC.wxVkey=1
}
var aXC=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var tYC=_n('view')
_rz(z,tYC,'class',7,e,s,gg)
var b1C=_n('view')
_rz(z,b1C,'class',8,e,s,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,9,e,s,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,10,e,s,gg)){x3C.wxVkey=1
}
else if(_oz(z,11,e,s,gg)){x3C.wxVkey=2
var f5C=_v()
_(x3C,f5C)
if(_oz(z,12,e,s,gg)){f5C.wxVkey=1
}
f5C.wxXCkey=1
}
var o4C=_v()
_(b1C,o4C)
if(_oz(z,13,e,s,gg)){o4C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
o4C.wxXCkey=1
_(tYC,b1C)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,14,e,s,gg)){eZC.wxVkey=1
}
eZC.wxXCkey=1
_(aXC,tYC)
var c6C=_mz(z,'view',['catchtap',15,'class',1,'data-isDiscount',2,'data-type',3],[],e,s,gg)
var h7C=_mz(z,'view',['class',19,'id',1],[],e,s,gg)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,21,e,s,gg)){o8C.wxVkey=1
}
var c9C=_v()
_(h7C,c9C)
if(_oz(z,22,e,s,gg)){c9C.wxVkey=1
var o0C=_v()
_(c9C,o0C)
if(_oz(z,23,e,s,gg)){o0C.wxVkey=1
var lAD=_v()
_(o0C,lAD)
if(_oz(z,24,e,s,gg)){lAD.wxVkey=1
var aBD=_mz(z,'sg-dynamic-tag',['bind:onDynamicRowClick',25,'bind:onDynamicTagClick',1,'containerWidth',2,'dynamicTags',3,'extra',4,'singleLine',5],[],e,s,gg)
_(lAD,aBD)
}
lAD.wxXCkey=1
lAD.wxXCkey=3
}
else{o0C.wxVkey=2
var tCD=_v()
_(o0C,tCD)
var eDD=function(oFD,bED,xGD,gg){
var fID=_v()
_(xGD,fID)
if(_oz(z,35,oFD,bED,gg)){fID.wxVkey=1
}
fID.wxXCkey=1
return xGD
}
tCD.wxXCkey=2
_2z(z,33,eDD,e,s,gg,tCD,'item','idx','idx')
}
o0C.wxXCkey=1
o0C.wxXCkey=3
}
o8C.wxXCkey=1
c9C.wxXCkey=1
c9C.wxXCkey=3
_(c6C,h7C)
_(aXC,c6C)
_(oVC,aXC)
lWC.wxXCkey=1
_(oTC,oVC)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,36,e,s,gg)){cUC.wxVkey=1
var cJD=_mz(z,'coupon-new-user',['bind:newUserCouponModuleShow',37,'bind:onClickNewUserCoupon',1,'newUserCouponTip',2,'posType',3],[],e,s,gg)
_(cUC,cJD)
}
var hKD=_n('view')
_rz(z,hKD,'class',41,e,s,gg)
var cMD=_mz(z,'navigator',['bindtap',42,'class',1],[],e,s,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,44,e,s,gg)){oND.wxVkey=1
}
oND.wxXCkey=1
_(hKD,cMD)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,45,e,s,gg)){oLD.wxVkey=1
}
oLD.wxXCkey=1
_(oTC,hKD)
cUC.wxXCkey=1
cUC.wxXCkey=3
_(r,oTC)
var cRC=_v()
_(r,cRC)
if(_oz(z,46,e,s,gg)){cRC.wxVkey=1
var lOD=_n('view')
_rz(z,lOD,'class',47,e,s,gg)
var aPD=_n('view')
_rz(z,aPD,'class',48,e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,49,e,s,gg)){tQD.wxVkey=1
}
var eRD=_v()
_(aPD,eRD)
if(_oz(z,50,e,s,gg)){eRD.wxVkey=1
}
tQD.wxXCkey=1
eRD.wxXCkey=1
_(lOD,aPD)
var bSD=_n('view')
_rz(z,bSD,'hidden',51,e,s,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,52,e,s,gg)){oTD.wxVkey=1
}
var xUD=_mz(z,'scroll-view',['scrollY',-1,'class',53],[],e,s,gg)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,54,e,s,gg)){oVD.wxVkey=1
var hYD=_mz(z,'coupon-new-user',['bind:newUserCouponModuleShow',55,'bind:onClickNewUserCoupon',1,'newUserCouponTip',2,'posType',3],[],e,s,gg)
_(oVD,hYD)
}
var oZD=_v()
_(xUD,oZD)
var c1D=_oz(z,60,e,s,gg)
var o2D=_gd(x[0],c1D,e_,d_)
if(o2D){
var l3D=_1z(z,59,e,s,gg) || {}
var cur_globalf=gg.f
oZD.wxXCkey=3
o2D(l3D,l3D,oZD,gg)
gg.f=cur_globalf
}
else _w(c1D,x[0],1,7091)
var fWD=_v()
_(xUD,fWD)
if(_oz(z,61,e,s,gg)){fWD.wxVkey=1
var a4D=_v()
_(fWD,a4D)
var t5D=function(b7D,e6D,o8D,gg){
var o0D=_v()
_(o8D,o0D)
if(_oz(z,64,b7D,e6D,gg)){o0D.wxVkey=1
}
o0D.wxXCkey=1
return o8D
}
a4D.wxXCkey=2
_2z(z,62,t5D,e,s,gg,a4D,'item','index','{{item.type}}')
}
var cXD=_v()
_(xUD,cXD)
if(_oz(z,65,e,s,gg)){cXD.wxVkey=1
var fAE=_v()
_(cXD,fAE)
var cBE=function(oDE,hCE,cEE,gg){
var lGE=_n('view')
_rz(z,lGE,'catchtap',68,oDE,hCE,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,69,oDE,hCE,gg)){aHE.wxVkey=1
}
aHE.wxXCkey=1
_(cEE,lGE)
return cEE
}
fAE.wxXCkey=2
_2z(z,66,cBE,e,s,gg,fAE,'item','index','index')
}
oVD.wxXCkey=1
oVD.wxXCkey=3
fWD.wxXCkey=1
cXD.wxXCkey=1
_(bSD,xUD)
oTD.wxXCkey=1
_(lOD,bSD)
var tIE=_mz(z,'friendAssistance',['bind:friendAssistanceClick',70,'bind:friendAssistanceShow',1,'friendAssistance',2,'type',3],[],e,s,gg)
_(lOD,tIE)
var eJE=_mz(z,'view',['class',74,'hidden',1,'packageType',2],[],e,s,gg)
var oLE=_v()
_(eJE,oLE)
var xME=function(fOE,oNE,cPE,gg){
var oRE=_v()
_(cPE,oRE)
var cSE=_oz(z,82,fOE,oNE,gg)
var oTE=_gd(x[0],cSE,e_,d_)
if(oTE){
var lUE=_1z(z,81,fOE,oNE,gg) || {}
var cur_globalf=gg.f
oRE.wxXCkey=3
oTE(lUE,lUE,oRE,gg)
gg.f=cur_globalf
}
else _w(cSE,x[0],1,9190)
return cPE
}
oLE.wxXCkey=2
_2z(z,79,xME,e,s,gg,oLE,'couponItem','index','index')
var bKE=_v()
_(eJE,bKE)
if(_oz(z,83,e,s,gg)){bKE.wxVkey=1
}
bKE.wxXCkey=1
_(lOD,eJE)
_(cRC,lOD)
}
cRC.wxXCkey=1
cRC.wxXCkey=3
fQC.pop()
fQC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-trade/restaurant/header/header.wxml'] = [$gwx16_XC_2, './sub-trade/restaurant/header/header.wxml'];else __wxAppCode__['sub-trade/restaurant/header/header.wxml'] = $gwx16_XC_2( './sub-trade/restaurant/header/header.wxml' );
	;__wxRoute = "sub-trade/restaurant/header/header";__wxRouteBegin = true;__wxAppCurrentFile__="sub-trade/restaurant/header/header.js";define("sub-trade/restaurant/header/header.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var i=require("../../../@babel/runtime/helpers/typeof"),n=t(require("../../../components/coupons-details/index.js")),r=require("../../../adapter/index.js"),s=t(require("../../../utils/image-scale.js")),c=require("../../../api/index.js"),p=require("../../../utils/timeTool.js"),u=t(require("../../../utils/business/errorInfoReport.js")),_=require("../../../api/analytics.js").event,d=require("../../../utils/ipx.js"),l=require("../../../constants.js"),f=l.URL_PREFIX,v=l.ANTI_SPIDER_PRELOGIN,h=require("../../../utils/get-poi-id.js"),b=r.wxAPI.navigateTo,m=3,g=5,w={1:"free",2:"Ongoing",3:"success",4:"fail0",5:"fail1"},C={1:"free_button",2:"share_button",3:"success",4:"fail"},I={behaviors:[n.default],properties:{poiInfo:{type:Object,value:{},observer:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=arguments.length>1?arguments[1]:void 0,a=t?t.pic_url:null;a&&this.setData({"poiInfo.picUrl":(0,s.default)(a,0,0,"o")||"https://p0.meituan.net/travelcube/0c6288462af86b23ea4066a051b3677e3102.png"}),e=e||{},t&&t.id&&t.id!==e.id&&this.update(),this.handleNewUserDiscount(t)}},handlePoiCouponUpdate:{type:Boolean,default:!1,observer:function(){this.handlePoiCoupon()}},matchAB:{type:Boolean,default:!1},drugMSCABstid:{type:String,default:""},hasShareCardBtn:{type:Boolean,default:!1},lxparams:{type:Object,default:{}}},pageLifetimes:{show:function(){var t=this.data,e=t.modalShown,a=t.friend_coupon_list;e&&a.length&&this.getFriendCoupon()}},data:{isIpx:d(),modalShown:!1,headerInfoAnimation:"",service_label:[],score:0,searchUrl:"".concat(f,"/package/shop-inner-search/shop-inner-search"),couponStatus:"no",maxCouponValue:0,is_favorite:0,actTabIndex:0,friend_assistance_title:[],newUserCouponTip:null,from:"restaurant",friend_coupon_list:[],showLoading:!1},created:function(){this.pageName="restaurant"},detached:function(){p.interval.clearInterval(this.countNewUserCouponTimer)},observers:{"poiInfo, hasShareCardBtn":function(t,e){t&&e&&this._lxShareCardBtnView()}},methods:{onShowSwitchPoi:function(){this.triggerEvent("onShowSwitchPoi")},handleNewUserDiscount:function(t){if(t&&"object"===i(t)&&t.poi_coupon&&t.poi_coupon.coupon_list){var e=t.poi_coupon,a=e.coupon_list,o=e.new_user_act_coupon_style,n=e.additional_info,s=null,c=[];a.forEach((function(t){t&&(2e3===t.coupon_type?s=t:c.push(t))}));var p=(0,r.getStore)().getState().user.token;s&&n&&(s.exp_info=n),this.setData({newUserCouponTip:s,couponList:c,new_user_act_coupon_style:o||null,hasLogin:!!p}),s&&(s.countTime=s.etime-Math.floor((new Date).valueOf()/1e3),this.countNewUserCouponTimeFunc())}},countNewUserCouponTimeFunc:function(){var t=this;p.interval.clearInterval(this.countNewUserCouponTimer);var e=this.data.newUserCouponTip;!e||e.countTime<=0||1!==e.coupon_status||(this.countNewUserCouponTimer=null,this.countNewUserCouponTimer=p.interval.setInterval((function(){if(t.data.newUserCouponTip){var e=t.data.newUserCouponTip.countTime;e>0?t.setData({"newUserCouponTip.countTime":e-1}):(p.interval.clearInterval(t.countNewUserCouponTimer),t.countNewUserCouponTimer=null,t.setData({newUserCouponTip:null}))}else p.interval.clearInterval(t.countNewUserCouponTimer),t.countNewUserCouponTimer=null}),1e3))},_lxNewUerCouponData:function(t,e){var a=this.data,o=a.new_user_act_coupon_style,i=a.newUserCouponTip||{},n=i.coupon_id,r=i.coupon_value,s=i.coupon_status,c=i.coupon_type,p=i.limit_price_value,u=this.data.poiInfo,_=u.id,d=u.poi_id_str;return{event_type:t,val_bid:e,val_lab:{coupon_threshold:p,custom:{coupon_id:n,coupon_type:c,coupon_amount:r,status:s,type:o,poi_id:h(_,d)}}}},newUserCouponModuleShow:function(){_(this._lxNewUerCouponData("view","b_waimai_4989mrx1_mv"))},onClickNewUserCouponTag:function(t){var e=t.detail,a=(void 0===e?{}:e).coupon;_(this._lxNewUerCouponData("click","b_waimai_4989mrx1_mc")),this.updateNewUserCouponStatus(a)},updateNewUserCouponStatus:function(t){var e=this,a=this.data.newUserCouponTip;if(a){var i=(a.exp_info||{}).randomMoneyCouponGroup,n=["A","B","C","D"].includes(i)&&1===t.coupon_status,r=[1,2,3,4,5,6,7,8,5].sort((function(){return.5-Math.random()}));r.push(t.coupon_value),this.setData({newUserCouponTip:o(o(o({},a),t),{},{countTime:t.etime-Math.floor((new Date).valueOf()/1e3),scrollAnimation:{show:n,valueData:r}})},(function(){e.countNewUserCouponTimeFunc()}))}},newUserCouponModalShow:function(){_(this._lxNewUerCouponData("view","b_waimai_newercoupon_mv"))},onClickNewUserCouponModal:function(t){var e=t.detail,a=(void 0===e?{}:e).coupon;_(this._lxNewUerCouponData("click","b_waimai_newercoupon_mc")),this.updateNewUserCouponStatus(a)},handlePoiCoupon:function(){try{var t=(this.data.poiInfo||{}).poi_coupon;this.handleNewUserDiscount(this.data.poiInfo);var e=[],a=0,o="no",i=0;if(t&&t.coupon_list&&t.coupon_list.length>0){t.coupon_list.forEach((function(t){0===t.coupon_status?e.push(t):1===t.coupon_status&&(e.push(t),a+=1);var o=t.coupon_value-0;i=o>i?o:i}));var n=e.length;n>0&&a===n?(o="got",this._lxCouponButtonView()):n>0&&a<n?(o="get",this._lxCouponButtonView()):o="no"}else o="no";var s=(0,r.getStore)().getState().user.token;this.setData({couponStatus:o,maxCouponValue:i,hasLogin:!!s})}catch(t){u.default.reportErrorInfo("sg-header-v2-handlePoiCoupon-error",t),console.error(t)}},update:function(){var t=this.data.poiInfo,e=t.id,a=t.poi_id_str,o=t.is_favorite;t.act_label_info&&t.act_label_info.length>0&&_({event_type:"view",val_bid:"b_gqenn3it",val_lab:{poi_id:h(e,a)}});var i=[];t.poi_service_label&&t.poi_service_label.service_label&&(i=t.poi_service_label.service_label),this.setData({poi_label:t.poi_label.labels,service_label:i,score:t.score.toFixed(1),is_favorite:o});var n=(0,r.getStore)().getState().poi.data.container_template.code;_({event_type:"view",val_bid:"b_rotmq7vy",val_lab:{poi_id:h(e,a),container_type:n}})},clickCollection:function(){var t=this;return a(e().mark((function a(){var o,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,!t.data.is_favorite){e.next=11;break}return _({event_type:"click",val_bid:"b_waimai_qfbdtr1v_mc",val_lab:{poi_id:h(t.data.poiInfo&&t.data.poiInfo.id,t.data.poiInfo&&t.data.poiInfo.poi_id_str)}}),e.next=5,(0,c.poiCollectionCancel)({wm_poi_id:t.data.poiInfo&&t.data.poiInfo.id,poi_id_str:t.data.poiInfo&&t.data.poiInfo.poi_id_str});case 5:t.setData({is_favorite:!1,toast:{show:!0,message:"已取消，无法在我的->收藏里找到我哦 ～"}}),o=t.data.poiInfo&&t.data.poiInfo.id,i=t.data.poiInfo&&t.data.poiInfo.poi_id_str,r.Storage.setStorageSync("cancel-collection",o&&-100!==o?o:i),e.next=16;break;case 11:return _({event_type:"click",val_bid:"b_waimai_ycjhqri0_mc",val_lab:{poi_id:h(t.data.poiInfo&&t.data.poiInfo.id,t.data.poiInfo&&t.data.poiInfo.poi_id_str)}}),e.next=14,(0,c.poiCollectionAdd)({wm_poi_id:t.data.poiInfo&&t.data.poiInfo.id,poi_id_str:t.data.poiInfo&&t.data.poiInfo.poi_id_str});case 14:t.setData({is_favorite:!0,toast:{show:!0,message:"已收藏，可以在我的->收藏里找到我哦 ～"}}),r.Storage.setStorageSync("cancel-collection","");case 16:e.next=25;break;case 18:if(e.prev=18,e.t0=e.catch(0),u.default.reportErrorInfo("sg-header-v2-clickCollection-error",e.t0),!e.t0||401!==e.t0.code){e.next=24;break}return(0,r.Login)({type:1,login_entry:1,afterLoginAction:v}),e.abrupt("return");case 24:t.setData({toast:{show:!0,message:e.t0.msg||"请求异常，请稍后重试"}});case 25:case"end":return e.stop()}}),a,null,[[0,18]])})))()},lxtabView:function(){var t=this.data.poiInfo&&this.data.poiInfo.id,e=this.data.poiInfo&&this.data.poiInfo.poi_id_str;_({event_type:"view",val_bid:"b_waimai_otxs3iuj_mv",val_lab:{poi_id:h(t,e),tab_code:1}}),_({event_type:"view",val_bid:"b_waimai_otxs3iuj_mv",val_lab:{poi_id:h(t,e),tab_code:2}})},modalChange:function(t){var e=t.currentTarget.dataset.type||"",a=this.data.poiInfo&&this.data.poiInfo.id,i=this.data.poiInfo&&this.data.poiInfo.poi_id_str;if("active"===e&&_({event_type:"click",val_bid:"b_bfjnoiy5",val_lab:{poi_id:h(a,i)}}),"coupons"===e&&_({event_type:"click",val_bid:"b_vm498o48",val_lab:{poi_id:h(a,i)}}),!this.data.modalShown){this.lxtabView();var n=this.data.poiInfo;if(0===this.data.actTabIndex){this.lxCouponsModuleView();var r={};if(n&&n.poi_coupon&&n.poi_coupon.extend_info){var s=n.poi_coupon.extend_info;r.rankTraceIdV2=s.rank_trace_id,r.rankExtendV2=s.rank_extend}_({event_type:"view",val_bid:"b_7dqyqmcp",val_lab:o(o({},r),{},{poi_id:h(a,i)})})}n.friend_help_coupon_tab&&1===n.friend_help_coupon_tab.is_show_tab&&this.getFriendCoupon(),this.setData({modalShown:!0,headerInfoAnimation:"closeCouponAnimationClass"})}},modalClose:function(){var t=this;this.setData({headerInfoAnimation:"openCouponAnimationClass",showLoading:!1},(function(){setTimeout((function(){t.setData({modalShown:!1,actTabIndex:0})}),200)}))},friendAssistanceShow:function(){var t=this.data.poiInfo||{},e=t.id,a=t.poi_id_str,o=t.friend_assistance;_({event_type:"view",val_bid:"b_waimai_zg96b2c3_mv",val_lab:{poi_id:h(e,a),activity_id:o.activity_id,tab_code:2}})},friendAssistanceClick:function(){var t=this.data.poiInfo||{},e=t.id,a=t.poi_id_str,o=t.friend_assistance;_({event_type:"click",val_bid:"b_waimai_zg96b2c3_mc",val_lab:{activity_id:o.activity_id,poi_id:h(e,a),tab_code:2}});var i=o.url.indexOf("http")>-1;b({url:i?"/pages/web-view/web-view?redirectUrl=".concat(encodeURIComponent(o.url)):o.url,notNeedAdapter:!1})},onClickPoiService:function(t){2===t.target.dataset.type&&r.eventBus.fire("alert",{title:"极速退款规则说明",messagelist:["1. 极速退款是商家为用户提供的退款权益，用户可在骑手服务/商家配送前使用该权益","2. 选择极速退款后无需商家同意即可直接退款至您的支付账户","3. 用户每周享有2次极速退款权益。如有刷单、恶意退款等行为将取消极速退款权益","4. 仅全单退款且金额少于200元的在线支付订单可使用极速退款权益","5. 如有其它问题，请咨询客服，美团保留法律允许范围内的活动解释权"],textOK:"知道了"})},navigateToTabs:function(){var t=this.data.poiInfo||{},e=t.id,a=t.poi_id_str,o=void 0===a?"":a,i=t.name,n=t.buz_type,r="";9===n&&(r="drug"),b({url:"/sub-restaurant/restaurant-tabs/restaurant-tabs?poi_id=".concat(e,"&poi_id_str=").concat(o,"&name=").concat(i,"&buz_type=").concat(n,"&source_BU=").concat(r)})},goToRestaurantInfo:function(){var t=this.data.poiInfo||{},e=t.id,a=t.poi_id_str,o=void 0===a?"":a,i=t.name,n=t.buz_type;_({event_type:"click",val_bid:"b_4nomhc0x",val_lab:{poi_id:h(e,o)}});var r="";9===n&&(r="drug"),b({url:"/sub-restaurant/restaurant-tabs/restaurant-tabs?poi_id=".concat(e,"&poi_id_str=").concat(o,"&name=").concat(i,"&panelIndex=1&buz_type=").concat(n,"&source_BU=").concat(r)})},clickSearchNavigator:function(){var t=this.data.poiInfo&&this.data.poiInfo.poi_id_str,e=(this.data.poiInfo||{}).buz_type,a=getApp().___source_BU||"",o="/package/shop-inner-search/shop-inner-search?poi_id=".concat(this.data.poiInfo&&this.data.poiInfo.id,"&poi_id_str=").concat(t||"","&source_BU=").concat(a,"&buz_type=").concat(e);this.data.poiInfo&&this.data.poiInfo.scheme_for_inshop?b({url:"/sub_medicine_pages/medicine".concat(this.data.poiInfo.scheme_for_inshop),notNeedAdapter:!0}):b({url:o,isPreLoad:!0});var i=getCurrentPages(),n=i[i.length-1]||{};n.preloadTrigger&&n.preloadTrigger({url:this.data.searchUrl});var s=(0,r.getStore)().getState().poi,c=s.data.container_template.code,p=s.id,u=s.poi_id_str;_({event_type:"click",val_bid:"b_610oD",val_lab:{poi_id:h(p,void 0===u?"":u),container_type:c}})},_lxCouponButtonView:function(){var t=this.data.poiInfo&&this.data.poiInfo.id,e=this.data.poiInfo&&this.data.poiInfo.poi_id_str;_({event_type:"view",val_bid:"b_v593m04z",val_lab:{poi_id:h(t,e||"")}})},onClickPanelHeader:function(t){var e=t.target.dataset,a=this.data.poiInfo&&this.data.poiInfo.id,o=this.data.poiInfo&&this.data.poiInfo.poi_id_str;this.setData({actTabIndex:Number(e.index)}),_({event_type:"click",val_bid:"b_waimai_otxs3iuj_mc",val_lab:{poi_id:h(a,o||""),tab_code:Number(e.index)+1}})},getFriendCoupon:function(){var t=this;return a(e().mark((function a(){var o,i,n,r,s,p,_,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.onGetCoupon){e.next=2;break}return e.abrupt("return");case 2:return t.onGetCoupon=!0,e.prev=3,o=t.data.poiInfo,i=o&&o.id,n=o&&o.poi_id_str,e.next=9,(0,c.friendCoupon)({wm_poi_id:i,poi_id_str:n,page_source:2});case 9:r=e.sent,s=r.friend_coupon_list,p=void 0===s?[]:s,_=r.extend_info,d=void 0===_?{}:_,u.default.raptorSetMetric("SGWXCouponFloatAPIRequestSuccess",1),p.forEach((function(t,e){t.lxLab={poi_id:h(i,n||""),activity_id:t.activity_uuid,coupon_id:t.coupon_id,list_goods_position:e,progress_state:w[t.friend_coupon_status],source_from:"store",channel_id:"store",task_id:t.team_id||"-999",activity_user_type:"owner",rankTraceId:d.rank_trace_id}})),p.length&&t.setData({friend_coupon_list:p},(function(){u.default.raptorSetMetric("SGWXCouponFloatRenderSuccess",1)})),e.next=22;break;case 19:e.prev=19,e.t0=e.catch(3),e.t0&&e.t0.code?u.default.raptorSetMetric("SGWXCouponFloatAPIRequestFail",1,{code:e.t0.code,message:e.t0.message}):u.default.reportErrorInfo("sg-couponFloatAPI-error",e.t0);case 22:return e.prev=22,t.onGetCoupon=!1,e.finish(22);case 25:case"end":return e.stop()}}),a,null,[[3,19,22,25]])})))()},onScan:function(){var t=this.data.poiInfo&&this.data.poiInfo.id,e=this.data.poiInfo&&this.data.poiInfo.poi_id_str;_({event_type:"click",val_bid:"b_waimai_d1uasick_mc",val_lab:{poi_id:h(t,e||"")}}),this.triggerEvent("onScan")},handleTagClick:function(t){this.triggerEvent("onClickTag",t.detail)},_lxShareCardBtnClick:function(){this._lxShareCardBtnReport("click","b_waimai_etbg8xga_mc")},_lxShareCardBtnView:function(){this._lxShareCardBtnReport("view","b_waimai_etbg8xga_mv")},_lxShareCardBtnReport:function(t,e){var a=this.data.poiInfo&&this.data.poiInfo.id,i=this.data.poiInfo&&this.data.poiInfo.poi_id_str;_({event_type:t,val_bid:e,val_lab:o({poi_id:h(a,i)},this.properties.lxparams||{})})},onShareCardBtnClick:function(){this.triggerEvent("displayShareCard"),this._lxShareCardBtnClick()},onCountOver:function(){this.getFriendCoupon()},goShare:function(t){var e=t.currentTarget.dataset,a=e.bid,i=e.item,n=e.btntype;_({event_type:"click",val_bid:a,val_lab:o(o({},i.lxLab),{},{btn_type:n||C[i.friend_coupon_status]})}),this.needRefresh=!0},goJump:function(t){var e=t.currentTarget.dataset,a=e.bid,i=e.item,n=e.jumpSctive;_({event_type:"click",val_bid:a,val_lab:o({},i.lxLab)}),this.needRefresh=!0,i.friend_coupon_status===m&&n?i.scheme_url&&b({url:i.scheme_url}):i.share_act_url&&b({url:i.share_act_url})},goInvite:function(t){var i=this;return a(e().mark((function a(){var n,s,p,d,l,f,v,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t.currentTarget.dataset,s=n.bid,p=n.item,d=n.btntype,_({event_type:"click",val_bid:s,val_lab:o(o({},p.lxLab),{},{btn_type:d||C[p.friend_coupon_status]})}),u.default.raptorSetMetric("SGWXCouponFloatClickStart",1),p.friend_coupon_status!==g){e.next=6;break}return u.default.raptorSetMetric("SGWXCouponFloatClickSuccess",1,{type:4}),e.abrupt("return");case 6:if(p.friend_coupon_status!==m){e.next=10;break}return i.goJump({currentTarget:{dataset:{bid:s,item:p,jumpSctive:!0}}}),u.default.raptorSetMetric("SGWXCouponFloatClickSuccess",1,{type:1}),e.abrupt("return");case 10:if(e.prev=10,!i.startTeaming){e.next=14;break}return u.default.raptorSetMetric("SGWXCouponFloatClickSuccess",1,{type:2}),e.abrupt("return");case 14:return i.startTeaming=!0,i.setData({showLoading:!0}),e.next=18,r.Jsguard.getFinger();case 18:if(e.t0=e.sent,e.t0){e.next=21;break}e.t0="";case 21:return l=e.t0,f={activityUuid:p.activity_uuid,fingerprint:l},e.next=25,(0,c.startModule)(f);case 25:i.needRefresh=!0,_({event_type:"click",val_bid:"b_waimai_vsme0o6s_mc",val_lab:o(o({},p.lxLab),{},{btn_type:"free_button"})}),b({url:"".concat(p.share_act_url,"&from=shareSuccess")}),u.default.raptorSetMetric("SGWXCouponFloatClickSuccess",1,{type:3}),e.next=36;break;case 31:e.prev=31,e.t1=e.catch(10),v=e.t1.code,h=e.t1.msg,i.setData({toast:{show:!0,message:h}}),v?u.default.raptorSetMetric("SGWXStartModuleFail",1,{code:v,msg:h}):u.default.reportErrorInfo("sg-header-v2-goInvite",e.t1);case 36:return e.prev=36,i.setData({showLoading:!1}),i.startTeaming=!1,e.finish(36);case 40:case"end":return e.stop()}}),a,null,[[10,31,36,40]])})))()}}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component(I);
},{isPage:false,isComponent:true,currentFile:'sub-trade/restaurant/header/header.js'});require("sub-trade/restaurant/header/header.js");$gwx16_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_3 || [];
function gz$gwx16_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'mpShopNew']]])
Z([3,'#333'])
Z([3,'handleNavBackClick'])
Z([3,'handleSetStatusBarAndNavHeight'])
Z([[7],[3,'showBack']])
Z([3,'#fff'])
Z([3,'dark'])
Z([[6],[[7],[3,'poiInfo']],[3,'name']])
Z([3,'onTap'])
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'page-container-flex fst-root'])
Z([a,[3,'top: '],[[2,'?:'],[[7],[3,'mpShopNew']],[1,0],[[7],[3,'statbarAndNavHeight']]],[3,'px;']])
Z([3,'handleDragEnd'])
Z(z[12])
Z([3,'handleBodyScroll'])
Z([1,false])
Z([[2,'?:'],[[7],[3,'mpShopNew']],[1,'mp-shop-new-content'],[1,'content h5-content']])
Z([1,true])
Z(z[17])
Z([3,'pageWrapperScroll'])
Z([[7],[3,'containerScrollTop']])
Z(z[17])
Z([[2,'?:'],[[7],[3,'mpShopNew']],[[7],[3,'resBoydScrollY']],[1,false]])
Z([[2,'?:'],[[7],[3,'isHideShopCart']],[1,'padding-bottom: 0px;'],[1,'']])
Z([[7],[3,'isShowGuide']])
Z([3,'closeGuide'])
Z([3,'restaurant'])
Z([1,1])
Z([3,'main,sub_meituan'])
Z([3,'openPopGroupADialog'])
Z([3,'gotCoupon'])
Z(z[2])
Z([3,'handleSetNewCouponStatus'])
Z(z[3])
Z([3,'navigateToLogin'])
Z([3,'onCouponItemClicked'])
Z([3,'onMagicCouponClick'])
Z([3,'onScan'])
Z([3,'onShowSwitchPoi'])
Z([3,'updateComplete'])
Z([3,'updateCouponsComplete'])
Z([[7],[3,'drug_detail_msc_stid']])
Z([[7],[3,'handlePoiCouponUpdate']])
Z([[7],[3,'hasShareCardBtn']])
Z([3,'header'])
Z([[7],[3,'isGatherPoi']])
Z([[7],[3,'newUserShareModuleLxParams']])
Z([[7],[3,'matchAB']])
Z([3,'sub_waimai,sub_meituan,main'])
Z([[7],[3,'pageScrollError']])
Z([[7],[3,'pageScrollTop']])
Z([[7],[3,'poiInfo']])
Z([3,'tab-goods'])
Z([3,'panel-food-content'])
Z(z[53])
Z([3,'handleScrollFirst'])
Z([3,''])
Z([3,'type-tab'])
Z(z[17])
Z([3,'leftTab'])
Z([[7],[3,'leftTabScrollTop']])
Z(z[17])
Z(z[17])
Z([[2,'?:'],[[2,'==='],[[7],[3,'packageType']],[1,'web']],[1,'height: calc(100vh - 400rpx)'],[1,'']])
Z([[7],[3,'menuTabs']])
Z([[7],[3,'index']])
Z([a,[3,'tag-'],z[65]])
Z(z[47])
Z([3,'chooseTag'])
Z([a,[3,'cat-box '],[[2,'?:'],[[2,'==='],[[7],[3,'activeTypeIndex']],[[7],[3,'index']]],[1,'active-type-one'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'tag']],[1,'op0050']],[1,'activityTag'],[1,'']]])
Z([3,'0'])
Z(z[65])
Z([[7],[3,'activeTypeIndex']])
Z([3,'firstCategoryView'])
Z([[2,'&&'],[[6],[[7],[3,'alreadySelecCount']],[[6],[[7],[3,'item']],[3,'tag']]],[[6],[[6],[[7],[3,'alreadySelecCount']],[[6],[[7],[3,'item']],[3,'tag']]],[3,'count']]])
Z(z[65])
Z([[7],[3,'item']])
Z([[7],[3,'spuRecycleViewTop']])
Z(z[64])
Z(z[65])
Z([a,z[66][1],z[65]])
Z([[2,'!'],[[7],[3,'matchAB']]])
Z(z[68])
Z([a,z[69][1],[[2,'?:'],[[2,'==='],[[7],[3,'activeTypeIndex']],[[7],[3,'index']]],[[2,'?:'],[[2,'&&'],[[7],[3,'subMenuTabs']],[[2,'>'],[[6],[[7],[3,'subMenuTabs']],[3,'length']],[1,0]]],[1,'active-type-two'],[1,'active-type-one']],[1,'']],z[69][3],z[69][4]])
Z(z[70])
Z(z[65])
Z(z[72])
Z(z[73])
Z(z[74])
Z(z[65])
Z(z[76])
Z(z[77])
Z([3,'subindex'])
Z([3,'subitem'])
Z([[7],[3,'subMenuTabs']])
Z([[7],[3,'subindex']])
Z([[2,'==='],[[7],[3,'activeTypeIndex']],[[7],[3,'index']]])
Z(z[68])
Z([a,[3,' left-sub-tab '],[[2,'?:'],[[2,'==='],[[7],[3,'activeTypeSubIndex']],[[7],[3,'subindex']]],[1,' active-type'],[1,'']]])
Z([3,'1'])
Z(z[72])
Z(z[95])
Z([a,[3,'subtag-'],z[95]])
Z([[6],[[7],[3,'subitem']],[3,'sub_name']])
Z([3,'hidding-scrollbar hidding-right'])
Z([3,'handlePullingUp'])
Z([3,'hanlePullingDown'])
Z([3,'_onPullDownRefresh'])
Z([3,'_onPullUpRefresh'])
Z([3,'sgScroll'])
Z([3,'scrollToLower'])
Z([3,'scrollToUpper'])
Z([[6],[[7],[3,'smoothRender']],[3,'canPullDown']])
Z([[6],[[7],[3,'smoothRender']],[3,'canPullUp']])
Z([3,'product-tab space-for-solt'])
Z([[6],[[7],[3,'smoothRender']],[3,'finishText']])
Z([[7],[3,'focusToId']])
Z([3,'spuScroll'])
Z([[6],[[7],[3,'smoothRender']],[3,'isTagHasMore']])
Z([[6],[[7],[3,'smoothRender']],[3,'isBottom']])
Z([[6],[[7],[3,'smoothRender']],[3,'isTop']])
Z([[6],[[7],[3,'smoothRender']],[3,'isUp']])
Z([[6],[[7],[3,'smoothRender']],[3,'loadingText']])
Z([[6],[[7],[3,'smoothRender']],[3,'loadMoreText']])
Z([[7],[3,'mpShopNew']])
Z([[6],[[7],[3,'smoothRender']],[3,'nomore']])
Z([[6],[[7],[3,'smoothRender']],[3,'nomoreText']])
Z(z[50])
Z([1,60])
Z([[6],[[7],[3,'smoothRender']],[3,'pullText']])
Z([[6],[[7],[3,'smoothRender']],[3,'refreshing']])
Z([[6],[[7],[3,'smoothRender']],[3,'releaseText']])
Z([[6],[[7],[3,'smoothRender']],[3,'scrollTop']])
Z([[2,'?:'],[[7],[3,'mpShopNew']],[[2,'&&'],[[7],[3,'sgScrollViewScrollY']],[[6],[[7],[3,'smoothRender']],[3,'spuCanScroll']]],[[6],[[7],[3,'smoothRender']],[3,'spuCanScroll']]])
Z([[7],[3,'subIndex']])
Z([[7],[3,'tagIndex']])
Z([[2,'&&'],[[7],[3,'matchAB']],[[2,'>'],[[6],[[7],[3,'subMenuTabs']],[3,'length']],[1,1]]])
Z([3,'food-sticky'])
Z([3,'sticky'])
Z(z[92])
Z(z[93])
Z(z[94])
Z(z[95])
Z(z[68])
Z([a,[3,'rest-tabitem '],[[2,'?:'],[[2,'==='],[[7],[3,'activeTypeSubIndex']],[[7],[3,'subindex']]],[1,' active'],[1,'']]])
Z(z[99])
Z(z[72])
Z(z[95])
Z([a,[3,'new-subtag-'],z[95]])
Z(z[103])
Z([[12],[[6],[[7],[3,'tools']],[3,'getSubActiveMenuItem']],[[5],[[5],[[7],[3,'subMenuTabs']]],[[7],[3,'activeTypeSubIndex']]]])
Z([3,'tab-header'])
Z(z[44])
Z([3,'main,sub_meituan,sub_waimai'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'merchantToolPoster']],[[6],[[7],[3,'merchantToolPoster']],[3,'imgUrl']]],[[7],[3,'isMerchantToolActivity']]])
Z(z[153])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isActivity']],[[7],[3,'inviteFriendsActStreamer']]],[[6],[[7],[3,'inviteFriendsActStreamer']],[3,'actStreamerTextOne']]])
Z([[6],[[7],[3,'menuData']],[3,'isIncrediblePrice']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'menuData']],[3,'activityStreamer']],[[6],[[6],[[7],[3,'menuData']],[3,'activityStreamer']],[3,'activity_text']]],[[2,'!'],[[12],[[6],[[7],[3,'tools']],[3,'getSubActiveMenuItem']],[[5],[[5],[[7],[3,'subMenuTabs']]],[[7],[3,'activeTypeSubIndex']]]]]])
Z([[6],[[7],[3,'menuData']],[3,'name']])
Z([3,'idx'])
Z([3,'item'])
Z([[6],[[7],[3,'smoothRender']],[3,'showList']])
Z([3,'id'])
Z([3,'spu-item-outer'])
Z([3,'content'])
Z([3,'height: 243rpx;'])
Z([3,'logCombineSubSpuView'])
Z([3,'onClickAddFood'])
Z([3,'onClickChooseFood'])
Z([3,'onClickDelFood'])
Z([3,'onClickImmediateBuy'])
Z(z[35])
Z([3,'onFoodDisabled'])
Z([3,'showModalNonsale'])
Z([3,'showProductInfo'])
Z([[7],[3,'cartCountMap']])
Z([[6],[[7],[3,'poiInfo']],[3,'dynamic_act_labels']])
Z([[7],[3,'extra']])
Z([a,[3,'spu-'],[[6],[[7],[3,'menuData']],[3,'tag']],[3,'-'],[[6],[[7],[3,'item']],[3,'id']]])
Z([[7],[3,'idx']])
Z(z[45])
Z(z[76])
Z(z[47])
Z([[7],[3,'mpShopYueshou']])
Z([[7],[3,'autoCart']])
Z([[7],[3,'poiId']])
Z([[7],[3,'poi_id_str']])
Z([[6],[[7],[3,'poiInfo']],[3,'status']])
Z([[6],[[7],[3,'poiInfo']],[3,'buz_type']])
Z([[7],[3,'receivedCoupons']])
Z(z[26])
Z([[2,'&&'],[[7],[3,'matchAB']],[[7],[3,'showFixed']]])
Z([3,'closeModal'])
Z([3,'hidding-right-fixed'])
Z(z[92])
Z(z[93])
Z(z[94])
Z(z[95])
Z(z[68])
Z([a,[3,'rest-tabitem fixed-width '],z[144][2]])
Z(z[99])
Z(z[72])
Z(z[95])
Z(z[103])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'matchAB']],[[7],[3,'subMenuTabs']]],[[2,'>='],[[6],[[7],[3,'subMenuTabs']],[3,'length']],[1,4]]])
Z([[6],[[7],[3,'modalFood']],[3,'activeAttrs']])
Z([[6],[[7],[3,'modalFood']],[3,'activeCount']])
Z([[6],[[7],[3,'modalFood']],[3,'activeNotSaleAttrMap']])
Z([[6],[[7],[3,'modalFood']],[3,'activeSku']])
Z([[6],[[7],[3,'modalFood']],[3,'attrText']])
Z([3,'hideModalFood'])
Z([3,'onClickModalFoodAdd'])
Z([3,'onClickModalFoodBtn'])
Z([3,'onClickModalFoodDel'])
Z([3,'onClickModalNotSaleAttrChange'])
Z([[6],[[7],[3,'modalFood']],[3,'discountInfo']])
Z([[6],[[7],[3,'modalFood']],[3,'lastAction']])
Z([[7],[3,'modalFood']])
Z([[6],[[7],[3,'modalFood']],[3,'original_index']])
Z([[6],[[7],[3,'modalFood']],[3,'price']])
Z([[6],[[7],[3,'modalFood']],[3,'priceOrigin']])
Z([[6],[[7],[3,'modalFood']],[3,'show']])
Z([[6],[[7],[3,'modalFood']],[3,'spu']])
Z([[6],[[7],[3,'modalFood']],[3,'unifyPrice']])
Z([3,'hideModalNonsale'])
Z([[6],[[7],[3,'nonsale']],[3,'show']])
Z([[6],[[7],[3,'nonsale']],[3,'status_remind_list']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'poiInfo']],[[2,'==='],[[12],[[7],[3,'Number']],[[5],[[7],[3,'poiId']]]],[[12],[[7],[3,'Number']],[[5],[[6],[[7],[3,'poiInfo']],[3,'id']]]]]],[[7],[3,'originPoiId']]],[[2,'!'],[[7],[3,'isHideShopCart']]]])
Z([[7],[3,'autoOpenCart']])
Z([3,'onCartUpdate'])
Z([3,'onLocationOpen'])
Z([3,'onPoiInfoReload'])
Z(z[37])
Z([[7],[3,'buz_type']])
Z([[7],[3,'cardExtendInfo']])
Z([[7],[3,'cartExtra']])
Z([[7],[3,'orderPreviewExtend']])
Z([3,'resturant-page'])
Z([[7],[3,'originPoiId']])
Z(z[187])
Z(z[51])
Z([[7],[3,'scanAddGoods']])
Z([[7],[3,'shopping_cart']])
Z([3,'updateBuyAgain'])
Z([[2,'!'],[[7],[3,'dataIsLoaded']]])
Z([3,'loading-template'])
Z(z[34])
Z([3,'onCloseActivityBanner'])
Z([[7],[3,'hasLogin']])
Z([[7],[3,'activityBannerlxProps']])
Z(z[153])
Z([[2,'?:'],[[7],[3,'inviteFriendsActStreamer']],[[6],[[7],[3,'inviteFriendsActStreamer']],[3,'inviteFriendsActPop']],[1,null]])
Z([[6],[[7],[3,'activityBanner']],[3,'show']])
Z([[7],[3,'floatData']])
Z([3,'showToast'])
Z(z[254])
Z([[7],[3,'activityFloatLxLab']])
Z(z[153])
Z([[7],[3,'isShowNearbyPoi']])
Z([[6],[[7],[3,'poiInfo']],[3,'change_poi_button']])
Z([3,'onCloseSwitchList'])
Z([3,'onPoiSwitch'])
Z([[6],[[7],[3,'poiInfo']],[3,'id']])
Z([[6],[[7],[3,'poiInfo']],[3,'poi_id_str']])
Z([[6],[[7],[3,'shareCanvasConfig']],[3,'show']])
Z([3,'setShareImgUrl'])
Z([[7],[3,'shareCanvasConfig']])
Z(z[153])
Z([3,'setShareCanvas2Img'])
Z([[6],[[7],[3,'popGroupAData']],[3,'commonInfo']])
Z([[6],[[7],[3,'popGroupAData']],[3,'dialogType']])
Z([[6],[[7],[3,'popGroupAData']],[3,'discountInfo']])
Z(z[153])
Z([[6],[[7],[3,'popGroupAData']],[3,'poiInfo']])
Z([[6],[[7],[3,'popGroupAData']],[3,'productInfo']])
Z([[7],[3,'isShowMsgBox']])
Z(z[276])
Z([[7],[3,'msgRequestArgs']])
Z([[7],[3,'msgRes']])
Z(z[153])
Z([3,'goToShopInnerSearch'])
Z([3,'onCloseScanNoGoodsDialog'])
Z(z[37])
Z([[7],[3,'showScanNoGoodsModule']])
Z([[6],[[7],[3,'poiInfo']],[3,'scheme_for_inshop']])
Z(z[153])
Z([[6],[[7],[3,'poiInfo']],[3,'poi_domain_type']])
Z(z[263])
Z(z[264])
Z(z[168])
Z(z[169])
Z(z[170])
Z([3,'onCloseScanGoodsDialog'])
Z([3,'onSpreadCart'])
Z(z[174])
Z(z[176])
Z([[7],[3,'showScanGoodsModule']])
Z(z[153])
Z(z[188])
Z([[7],[3,'scanGoodList']])
Z([3,'closePopGroupADialog'])
Z(z[301])
Z([3,'openPopGroupAFace2Face'])
Z([3,'openPopGroupAPoster'])
Z([3,'popGroupALxReport'])
Z([3,'setPopGroupAPosterImgUrl'])
Z(z[270])
Z([[6],[[7],[3,'popGroupAData']],[3,'dialogSource']])
Z(z[271])
Z([[7],[3,'popGroupADialogVisible']])
Z(z[272])
Z(z[153])
Z(z[274])
Z([[6],[[7],[3,'popGroupAData']],[3,'qrcodeInfo']])
Z([a,[3,'display: '],[[2,'?:'],[[7],[3,'popGroupADialogVisible']],[1,'flex'],[1,'none']]])
Z([[7],[3,'popGroupAFace2FaceVisible']])
Z([3,'backPopGroupADialog'])
Z(z[270])
Z(z[308])
Z(z[271])
Z(z[272])
Z(z[153])
Z(z[274])
Z(z[314])
Z([a,z[315][1],[[2,'?:'],[[7],[3,'popGroupAFace2FaceVisible']],[1,'flex'],[1,'none']]])
Z(z[317])
Z(z[306])
Z(z[270])
Z(z[308])
Z(z[271])
Z(z[272])
Z(z[153])
Z(z[274])
Z(z[314])
Z([a,z[315][1],[[2,'?:'],[[7],[3,'popGroupAPosterVisible']],[1,'flex'],[1,'none']]])
Z([[7],[3,'showCouponPacket']])
Z([3,'displayCouponPacket'])
Z([3,'hiddenCouponPacket'])
Z([[7],[3,'listOfCouponPacket']])
Z(z[153])
Z([3,'position: absolute'])
Z([[7],[3,'activityDialogModuleList']])
Z(z[342])
Z([3,'main,sub_waimai'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_3=true;
var x=['./sub-trade/restaurant/restaurant.wxml','../../pages/base-template.wxml','./loading-template/loading-template.wxml','../../components/spuItem/spuItemLoading.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_3_1()
var tWE=_n('view')
var eXE=_v()
_(tWE,eXE)
if(_oz(z,0,e,s,gg)){eXE.wxVkey=1
var bYE=_mz(z,'sg-custom-nav',['bgColor',1,'bind:handleNavBackClick',1,'bind:handleSetStatusBarAndNavHeight',2,'showBack',3,'textColor',4,'theme',5,'title',6],[],e,s,gg)
_(eXE,bYE)
}
var oZE=_mz(z,'view',['bindtap',8,'capture-bind:touchstart',1,'class',2,'style',3],[],e,s,gg)
var x1E=e_[x[0]].j
var o2E=e_[x[0]].i
_ic(x[1],e_,x[0],e,s,oZE,gg);
_ai(o2E,x[2],e_,x[0],1,530)
var eBF=_mz(z,'scroll-view',['binddragging',12,'binddragstart',1,'bindscroll',2,'bounces',3,'class',4,'enablePassive',5,'enhanced',6,'id',7,'scrollTop',8,'scrollWithAnimation',9,'scrollY',10,'style',11],[],e,s,gg)
var bCF=_v()
_(eBF,bCF)
if(_oz(z,24,e,s,gg)){bCF.wxVkey=1
var oDF=_mz(z,'guide-collection',['bind:closeCbk',25,'curPage',1,'mode',2,'packageType',3],[],e,s,gg)
_(bCF,oDF)
}
var xEF=_mz(z,'header-v2',['bind:displayShareCard',29,'bind:gotCoupon',1,'bind:handleNavBackClick',2,'bind:handleSetNewCouponStatus',3,'bind:handleSetStatusBarAndNavHeight',4,'bind:navigateToLogin',5,'bind:onClickTag',6,'bind:onMagicCouponClick',7,'bind:onScan',8,'bind:onShowSwitchPoi',9,'bind:updateComplete',10,'bind:updateCouponsComplete',11,'drugMSCABstid',12,'handlePoiCouponUpdate',13,'hasShareCardBtn',14,'id',15,'isGatherPoi',16,'lxparams',17,'matchAB',18,'packageType',19,'pageScrollError',20,'pageScrollTop',21,'poiInfo',22],[],e,s,gg)
_(eBF,xEF)
var oFF=_n('view')
_rz(z,oFF,'id',52,e,s,gg)
var fGF=e_[x[0]].i
_ai(fGF,x[3],e_,x[0],1,2231)
var cHF=_mz(z,'view',['class',53,'id',1],[],e,s,gg)
var hIF=_mz(z,'scroll-view',['bindscroll',55,'catch:dragstart',1,'class',2,'enhanced',3,'id',4,'scrollTop',5,'scrollWithAnimation',6,'scrollY',7,'style',8],[],e,s,gg)
var oJF=_v()
_(hIF,oJF)
var cKF=function(lMF,oLF,aNF,gg){
var ePF=_v()
_(aNF,ePF)
if(_oz(z,67,lMF,oLF,gg)){ePF.wxVkey=1
var bQF=_mz(z,'view',['bindtap',68,'class',1,'data-ctype',2,'data-index',3],[],lMF,oLF,gg)
var oRF=_mz(z,'category',['activeTypeIndex',72,'bind:firstCategoryView',1,'count',2,'index',3,'item',4,'spuRecycleViewTop',5],[],lMF,oLF,gg)
_(bQF,oRF)
_(ePF,bQF)
}
ePF.wxXCkey=1
ePF.wxXCkey=3
return aNF
}
oJF.wxXCkey=4
_2z(z,64,cKF,e,s,gg,oJF,'item','index','{{index}}')
var xSF=_v()
_(hIF,xSF)
var oTF=function(cVF,fUF,hWF,gg){
var cYF=_v()
_(hWF,cYF)
if(_oz(z,81,cVF,fUF,gg)){cYF.wxVkey=1
var oZF=_mz(z,'view',['bindtap',82,'class',1,'data-ctype',2,'data-index',3],[],cVF,fUF,gg)
var l1F=_mz(z,'category',['activeTypeIndex',86,'bind:firstCategoryView',1,'count',2,'index',3,'item',4,'spuRecycleViewTop',5],[],cVF,fUF,gg)
_(oZF,l1F)
_(cYF,oZF)
var a2F=_v()
_(cYF,a2F)
var t3F=function(b5F,e4F,o6F,gg){
var o8F=_v()
_(o6F,o8F)
if(_oz(z,96,b5F,e4F,gg)){o8F.wxVkey=1
var f9F=_mz(z,'view',['bindtap',97,'class',1,'data-ctype',2,'data-index',3,'data-sub-index',4,'id',5],[],b5F,e4F,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,103,b5F,e4F,gg)){c0F.wxVkey=1
}
c0F.wxXCkey=1
_(o8F,f9F)
}
o8F.wxXCkey=1
return o6F
}
a2F.wxXCkey=2
_2z(z,94,t3F,cVF,fUF,gg,a2F,'subitem','subindex','{{subindex}}')
}
cYF.wxXCkey=1
cYF.wxXCkey=3
return hWF
}
xSF.wxXCkey=4
_2z(z,78,oTF,e,s,gg,xSF,'item','index','{{index}}')
_(cHF,hIF)
var hAG=_n('view')
_rz(z,hAG,'class',104,e,s,gg)
var oDG=_mz(z,'sg-scroll-view',['bind:handlePullingUp',105,'bind:hanlePullingDown',1,'bindpulldownrefresh',2,'bindpulluprefresh',3,'bindscroll',4,'bindscrolltolower',5,'bindscrolltoupper',6,'canPullDown',7,'canPullUp',8,'class',9,'finishText',10,'focusToId',11,'id',12,'isTagHasMore',13,'isBottom',14,'isTop',15,'isUp',16,'loadingText',17,'loadmoreText',18,'mpShopNew',19,'nomore',20,'nomoreText',21,'pageScrollTop',22,'pullDownHeight',23,'pullText',24,'refreshing',25,'releaseText',26,'scrollTop',27,'scrollY',28,'subIndex',29,'tagIndex',30],[],e,s,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,136,e,s,gg)){lEG.wxVkey=1
var aFG=_mz(z,'view',['class',137,'slot',1],[],e,s,gg)
var eHG=_v()
_(aFG,eHG)
var bIG=function(xKG,oJG,oLG,gg){
var cNG=_mz(z,'view',['bindtap',143,'class',1,'data-ctype',2,'data-index',3,'data-sub-index',4,'id',5],[],xKG,oJG,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,149,xKG,oJG,gg)){hOG.wxVkey=1
}
hOG.wxXCkey=1
_(oLG,cNG)
return oLG
}
eHG.wxXCkey=2
_2z(z,141,bIG,e,s,gg,eHG,'subitem','subindex','{{subindex}}')
var tGG=_v()
_(aFG,tGG)
if(_oz(z,150,e,s,gg)){tGG.wxVkey=1
}
tGG.wxXCkey=1
_(lEG,aFG)
}
var oPG=_mz(z,'view',['id',151,'slot',1],[],e,s,gg)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,154,e,s,gg)){cQG.wxVkey=1
}
else{cQG.wxVkey=2
var lSG=_v()
_(cQG,lSG)
if(_oz(z,156,e,s,gg)){lSG.wxVkey=1
}
lSG.wxXCkey=1
}
var oRG=_v()
_(oPG,oRG)
if(_oz(z,157,e,s,gg)){oRG.wxVkey=1
}
else{oRG.wxVkey=2
var aTG=_v()
_(oRG,aTG)
if(_oz(z,158,e,s,gg)){aTG.wxVkey=1
}
var tUG=_v()
_(oRG,tUG)
if(_oz(z,159,e,s,gg)){tUG.wxVkey=1
}
aTG.wxXCkey=1
tUG.wxXCkey=1
}
cQG.wxXCkey=1
oRG.wxXCkey=1
_(oDG,oPG)
var eVG=_v()
_(oDG,eVG)
var bWG=function(xYG,oXG,oZG,gg){
var c2G=_mz(z,'view',['class',164,'slot',1,'style',2],[],xYG,oXG,gg)
var h3G=_mz(z,'spuItem',['bind:logCombineSubSpuView',167,'bind:onClickAddFood',1,'bind:onClickChooseFood',2,'bind:onClickDelFood',3,'bind:onClickImmediateBuy',4,'bind:onClickTag',5,'bind:onFoodDisabled',6,'bind:showModalNonsale',7,'bind:showProductInfo',8,'cartCountMap',9,'dynamicTags',10,'extra',11,'id',12,'index',13,'isGatherPoi',14,'item',15,'matchAB',16,'mpShopYueshou',17,'needAutoAdd',18,'poiId',19,'poiIdStr',20,'poiStatus',21,'poiType',22,'receivedCoupons',23,'sortName',24],[],xYG,oXG,gg)
_(c2G,h3G)
_(oZG,c2G)
return oZG
}
eVG.wxXCkey=4
_2z(z,162,bWG,e,s,gg,eVG,'item','idx','id')
lEG.wxXCkey=1
_(hAG,oDG)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,192,e,s,gg)){oBG.wxVkey=1
var o4G=_mz(z,'view',['catchtap',193,'class',1],[],e,s,gg)
var c5G=_v()
_(o4G,c5G)
var o6G=function(a8G,l7G,t9G,gg){
var bAH=_mz(z,'view',['bindtap',199,'class',1,'data-ctype',2,'data-index',3,'data-sub-index',4],[],a8G,l7G,gg)
var oBH=_v()
_(bAH,oBH)
if(_oz(z,204,a8G,l7G,gg)){oBH.wxVkey=1
}
oBH.wxXCkey=1
_(t9G,bAH)
return t9G
}
c5G.wxXCkey=2
_2z(z,197,o6G,e,s,gg,c5G,'subitem','subindex','{{subindex}}')
_(oBG,o4G)
}
var cCG=_v()
_(hAG,cCG)
if(_oz(z,205,e,s,gg)){cCG.wxVkey=1
}
oBG.wxXCkey=1
cCG.wxXCkey=1
_(cHF,hAG)
_(oFF,cHF)
var xCH=_mz(z,'modal-food',['activeAttrs',206,'activeCount',1,'activeNotSaleAttrMap',2,'activeSku',3,'attrText',4,'bind:hideModalFood',5,'bind:onClickModalFoodAdd',6,'bind:onClickModalFoodBtn',7,'bind:onClickModalFoodDel',8,'bind:onClickModalNotSaleAttrChange',9,'discountInfo',10,'lastAction',11,'modalFood',12,'originalIndex',13,'price',14,'priceOrigin',15,'show',16,'spu',17,'unifyPrice',18],[],e,s,gg)
_(oFF,xCH)
var oDH=_mz(z,'nonsale',['bind:hideModalNonsale',225,'show',1,'statusRemindList',2],[],e,s,gg)
_(oFF,oDH)
fGF.pop()
_(eBF,oFF)
bCF.wxXCkey=1
bCF.wxXCkey=3
_(oZE,eBF)
var f3E=_v()
_(oZE,f3E)
if(_oz(z,228,e,s,gg)){f3E.wxVkey=1
var fEH=_mz(z,'cart',['autoOpenCart',229,'bind:onCartUpdate',1,'bind:onLocationOpen',2,'bind:onPoiInfoReload',3,'bind:onScan',4,'buzType',5,'cartExtendInfo',6,'extra',7,'orderPreviewExtend',8,'pageName',9,'poiId',10,'poiIdStr',11,'poiInfo',12,'scanAddGoods',13,'shoppingCart',14,'updateBuyAgain',15],[],e,s,gg)
_(f3E,fEH)
}
var c4E=_v()
_(oZE,c4E)
if(_oz(z,245,e,s,gg)){c4E.wxVkey=1
var cFH=_v()
_(c4E,cFH)
var hGH=_oz(z,246,e,s,gg)
var oHH=_gd(x[0],hGH,e_,d_)
if(oHH){
var cIH={}
var cur_globalf=gg.f
cFH.wxXCkey=3
oHH(cIH,cIH,cFH,gg)
gg.f=cur_globalf
}
else _w(hGH,x[0],1,12740)
}
var oJH=_mz(z,'activity-banner',['bind:navigateToLogin',247,'bind:onCloseActivityBanner',1,'hasLogin',2,'lxProps',3,'packageType',4,'proData',5,'show',6],[],e,s,gg)
_(oZE,oJH)
var h5E=_v()
_(oZE,h5E)
if(_oz(z,254,e,s,gg)){h5E.wxVkey=1
var lKH=_mz(z,'activity-float',['bind:clickCallBack',255,'floatData',1,'lxLab',2,'packageType',3],[],e,s,gg)
_(h5E,lKH)
}
var o6E=_v()
_(oZE,o6E)
if(_oz(z,259,e,s,gg)){o6E.wxVkey=1
var aLH=_mz(z,'switch-poi',['actInfo',260,'bind:onCloseSwitchList',1,'bind:onPoiSwitch',2,'poiId',3,'poiIdStr',4],[],e,s,gg)
_(o6E,aLH)
}
var c7E=_v()
_(oZE,c7E)
if(_oz(z,265,e,s,gg)){c7E.wxVkey=1
var tMH=_mz(z,'share-canvas',['bindtempfile',266,'config',1,'packageType',2],[],e,s,gg)
_(c7E,tMH)
}
var eNH=_mz(z,'async-share-canvas-2',['bind:tempfile',269,'commonInfo',1,'dialogType',2,'discountInfo',3,'packageType',4,'poiInfo',5,'productInfo',6],[],e,s,gg)
_(oZE,eNH)
var o8E=_v()
_(oZE,o8E)
if(_oz(z,276,e,s,gg)){o8E.wxVkey=1
var bOH=_mz(z,'msg-box',['isshow',277,'msgRequestArgs',1,'msgRes',2,'packageType',3],[],e,s,gg)
_(o8E,bOH)
}
var oPH=_mz(z,'scan-no-goods-module',['bind:goToShopInnerSearch',281,'bind:onCloseScanNoGoodsDialog',1,'bind:onScan',2,'isShow',3,'jumpScheme',4,'packageType',5,'poiDomainType',6,'poiId',7,'poiIdStr',8],[],e,s,gg)
_(oZE,oPH)
var xQH=_mz(z,'scan-goods-module',['bind:onClickAddFood',290,'bind:onClickChooseFood',1,'bind:onClickDelFood',2,'bind:onCloseScanGoodsDialog',3,'bind:onSpreadCart',4,'bind:showModalNonsale',5,'cartCountMap',6,'isShow',7,'packageType',8,'poiStatus',9,'productList',10],[],e,s,gg)
_(oZE,xQH)
var oRH=_mz(z,'async-pop-group-a-dialog',['bind:close',301,'bind:onCancelClick',1,'bind:onFace2FaceClick',2,'bind:onPosterClick',3,'bind:popGroupALxReport',4,'bind:tempfile',5,'commonInfo',6,'dialogSource',7,'dialogType',8,'dialogVisible',9,'discountInfo',10,'packageType',11,'poiInfo',12,'qrcodeInfo',13,'style',14],[],e,s,gg)
_(oZE,oRH)
var l9E=_v()
_(oZE,l9E)
if(_oz(z,316,e,s,gg)){l9E.wxVkey=1
var fSH=_mz(z,'async-pop-group-a-face2face',['bind:close',317,'commonInfo',1,'dialogSource',2,'dialogType',3,'discountInfo',4,'packageType',5,'poiInfo',6,'qrcodeInfo',7,'style',8],[],e,s,gg)
_(l9E,fSH)
}
var cTH=_mz(z,'async-pop-group-a-poster',['bind:close',326,'bind:tempfile',1,'commonInfo',2,'dialogSource',3,'dialogType',4,'discountInfo',5,'packageType',6,'poiInfo',7,'qrcodeInfo',8,'style',9],[],e,s,gg)
_(oZE,cTH)
var a0E=_v()
_(oZE,a0E)
if(_oz(z,336,e,s,gg)){a0E.wxVkey=1
var hUH=_mz(z,'async-restaurant-and-goods-detail-share-coupon-packet',['bind:displayCouponPacket',337,'bind:hiddenCouponPacket',1,'couponList',2,'packageType',3,'style',4],[],e,s,gg)
_(a0E,hUH)
}
var tAF=_v()
_(oZE,tAF)
if(_oz(z,342,e,s,gg)){tAF.wxVkey=1
var oVH=_mz(z,'activity-dialog',['activityDialogModuleList',343,'packageType',1],[],e,s,gg)
_(tAF,oVH)
}
f3E.wxXCkey=1
f3E.wxXCkey=3
c4E.wxXCkey=1
h5E.wxXCkey=1
h5E.wxXCkey=3
o6E.wxXCkey=1
o6E.wxXCkey=3
c7E.wxXCkey=1
c7E.wxXCkey=3
o8E.wxXCkey=1
o8E.wxXCkey=3
l9E.wxXCkey=1
l9E.wxXCkey=3
a0E.wxXCkey=1
a0E.wxXCkey=3
tAF.wxXCkey=1
tAF.wxXCkey=3
o2E.pop()
x1E.pop()
_(tWE,oZE)
eXE.wxXCkey=1
eXE.wxXCkey=3
_(r,tWE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-trade/restaurant/restaurant.wxml'] = [$gwx16_XC_3, './sub-trade/restaurant/restaurant.wxml'];else __wxAppCode__['sub-trade/restaurant/restaurant.wxml'] = $gwx16_XC_3( './sub-trade/restaurant/restaurant.wxml' );
	;__wxRoute = "sub-trade/restaurant/restaurant";__wxRouteBegin = true;__wxAppCurrentFile__="sub-trade/restaurant/restaurant.js";define("sub-trade/restaurant/restaurant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../../@babel/runtime/helpers/slicedToArray"),a=require("../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../@babel/runtime/helpers/typeof"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../adapter/index.js"),s=require("../../actions/poi.js"),u=require("../../actions/purchase.js"),c=require("../../utils/business/newOwlErrorManager.js"),d=e(require("../../api/current-limiting-utils.js")),p=require("../../utils/business/jump-in-deal/index.js"),l=e(require("../../pages/base.js")),h=e(require("./js/tab-goods.js")),g=e(require("./js/smooth-render.js")),_=e(require("./js/log.js")),f=e(require("./js/activity.js")),m=e(require("../../utils/business/dialog.js")),S=e(require("../../components/activity-float/cashback.js")),v=e(require("./js/receive-coupon.js")),x=e(require("../../components/activity-dialog/js/activity-dialog-mix.js")),b=require("../../config/package-constants.js"),w=require("../../components/cart/cart-ui/operate.js"),C=e(require("../../components/cart/cart-manager/index.js")),P=e(require("./js/guide-page-request.js")),I=e(require("../../utils/business/errorInfoReport.js")),y=require("../../utils/param.js"),T=require("../../utils/business/follow-order.js"),k=require("../../utils/array-equal-ignore-order.js"),D=require("../../utils/business/sg-link-data.js"),R=require("../../components/cart/cart-ui/js/submit.js"),A=require("../../utils/timeTool.js"),F=(require("../../constants.js"),require("../../components/food-count-unit/food-count-unit-require.js")),G=require("../../components/modal-food/modal-food-require.js"),L=require("../../components/modal-nonsale/modal-nonsale-require.js"),q=require("../../components/product-info/product-info-require.js"),M=require("../../utils/pop-group-a-dialog-mixin.js"),U=require("../../utils/mix.js"),O=require("../../api/index.js"),B=O.poiFood,j=O.restaurantScan,E=O.autoReceiveCoupon,N=require("../../utils/image-scale.js"),V=require("../../components/rohr/rohr.js"),H=require("../../weapp-redux/index.js").connect,J=require("../../utils/rpxTranslate.js"),Y=require("../../utils/ipx.js"),z=require("../../utils/get-poi-id.js"),Q=require("../../constants.js"),W=Q.B_FOOD,K=Q.CODE_GOTO_LOGIN,X=Q.CODE_PRELOGIN,Z=Q.ANTI_SPIDER_FORCE_LOGIN,$=Q.ANTI_SPIDER_PRELOGIN,ee=Q.URL_PREFIX,te=Q.SHOP_IMG_DEFAULT,ae=Q.ORDER_FLAG,oe=n.wxAPI.switchTab,ie=n.wxAPI.redirectTo,re=n.wxAPI.navigateTo,ne=3,se=4,ue={pageTokenMetric:"WXRestuarant",data:{packageType:"main",isIpx:Y(),dataIsLoaded:!1,hasUserInfo:!(!wx.canIUse||!wx.canIUse("button.open-type.getUserInfo")),shareCanvasConfig:{show:!1,config:null},activityBanner:{show:!1},isShowGuide:!1,floatData:null,isShowMsgBox:!1,activityFloatLxLab:{},autoOpenCart:{},searchRecommendCollocateCard:{},showFixed:!1,matchAB:!1,receivedCoupons:{},showShareCard:!1,showCouponPacket:!1,hasShareCardBtn:!1,listOfCouponPacket:[],cardExtendInfo:{},medExtra:121212,newUserShareModuleLxParams:{},sourceType:"store",showSharePanel:!1,resBoydScrollY:!1,statbarAndNavHeight:0,pageScrollTop:0,pageScrollError:!1,popGroupALxGlobalParams:{},extra:{},isGatherPoi:!1,isHideShopCart:!1,containerScrollTop:0,showBack:!0},stids:-999,hasReportLoaded:!1,metricInst:null,isAutoOpenCart:!1,priceCurrent:"",priceShare:"",poiId:"",poi_id_str:"",spuId:"",shareData:{imgUrl:"",title:""},pageName:"restaurant",id:"restaurant",onLoadFocus:null,currentShowSpus:[],leftTabHeight:0,scrollConst:{touchStartPosition:0,touchStartTime:0,isRequesting:!1},itemHeight:J(243,"px"),tagIndex:0,subTagIndex:0,onPreLoad:function(e){var t=this;return r(a().mark((function r(){var s,u,c,d,p,l,h,g,_,f,m,S,v,x,b;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(s=e.spu_id,u=e.poi_id,c=void 0===u?"":u,d=e.poi_id_str,p=void 0===d?"":d,l=e.orderUserId,h=e.orderViewId,g=e.isOrderShare,_=e.extra,f=e.team_id,m=e.isFromShareCardForFanpa,S=g?{orderUserId:l,orderViewId:h}:{},v="",!t.extra||!t.extra.is_union_ditui){a.next=7;break}return a.next=6,n.Jsguard.getFinger();case 6:v=a.sent;case 7:x=_;try{x="object"===i(_)?_:JSON.parse(decodeURIComponent(_||"{}"))}catch(e){}return(b=o(o({wm_poi_id:c,poi_id_str:p,product_spu_id:s||"",trace_tag:t.traceTagEnd({tgt_block:W}),need_spu_count_cut:1,extra:JSON.stringify(o(o({},t.couponUseParams),x)),team_id:f,fingerprint:v},S),{},{isFromShareCardForFanpa:m})).g_source=t.g_source||"",a.abrupt("return",B(b));case 12:case"end":return a.stop()}}),r)})))()},onAutoReceiveCoupon:function(e){return E({data:e})},showallTab:function(){var e=this.data.showFixed;this.setData({showFixed:!e})},cacheWmJuBaoPenData:function(e){var t=e.act_page_code;n.globalData.act_page_code=t},removeWmJuBaoPenData:function(){n.globalData.act_page_code=null},setMetric:function(){},onCloseSwitchList:function(){this.setData({isShowNearbyPoi:!1})},handleSwitchPoi:function(e){try{if(e){var t=decodeURIComponent(decodeURIComponent(e));this.couponUseParams=JSON.parse(t);var a=this.couponUseParams||{};this.setData({extra:o(o({},a),t)})}}catch(e){}},getCurrTag:function(e){var t=e.extra;return this.handleSwitchPoi(t),this.couponUseParams&&this.couponUseParams.tag_id?this.couponUseParams.tag_id:""},onReady:function(){this.redirectToShoppingGuide(this.options)},onBackFromShoppingGuide:function(){if(C.default.getCartById(this.data.originPoiId)){var e=C.default.getCartById(this.data.originPoiId).shippingGuideProduct;e&&e.length&&this.isFromShoppingGuide&&(this.isFromShoppingGuide=!1,C.default.getCartById(this.data.originPoiId).shippingGuideProduct=null,C.default.getCartById(this.data.originPoiId).addBatch({foodlist:e,hasCollect:!0,hasProduct:!0}))}},showEnterToast:function(e){var t=this;e.pageToast&&setTimeout((function(){t.toast({message:e.pageToast})}),1e3)},onLoad:function(e){var t=this;this.pageMetricsHandler=this.startMetricsPoint("page_load_speed"),this.showEnterToast(e),this.options=e,getApp().sg_shopping_guide_data={brandOwnerId:e.agencyId,pageSource:e.page_source},this.setMetric(0);var a=getCurrentPages(),r=a[a.length-2],s={},d=(0,p.handleOnLoadArgWithURL)(e),l={};try{s=(s=e.extra?decodeURIComponent(decodeURIComponent(e.extra)):e.extra)?JSON.parse(s):s,s="object"===i(s)?s:{},d.extra&&(l=Object.assign(l,JSON.parse(decodeURIComponent(d.extra||"{}"))))}catch(e){I.default.reportErrorInfo("ditui-activity-dialog",JSON.stringify({codeTag:"restaurant:onLoad",stackTrace:e,options:d}))}this.extra=o(o({},l),{},{agencyId:e.agencyId,unionId:e.unionId,salesId:e.salesId},s);try{this.dituiLxLab=JSON.parse(decodeURIComponent(e.dituiLxParams)||"{}")}catch(e){this.dituiLxLab={}}r&&r.__route__.includes((0,b.getTypeConst)().url_prefix)&&(r.backFrom="restaurant");var h=d.poi_id,g=void 0===h?"":h,_=d.spu_id,f=void 0===_?"":_,m=d.cat_id,S=void 0===m?0:m,v=d.hash_id,x=void 0===v?"":v,w=d.poi_id_str,C=void 0===w?"":w,P=d.tag,y=void 0===P?"":P,T=d.from,k=d.scene,R=d.current_price,A=d.utm_source,F=d.orderUserId,G=d.orderViewId,L=d.isOrderShare,q=d.spu_list,M=d.g_source,U=d.need_add,O=void 0===U?0:U,B=d.auto_sku_count,j=d.sku_id,E=d.auto_open_cart,N=void 0!==E&&E,V=d.team_id,H=d.abtest,J=d.channel_id,Y=d.rule_id,z=d.is_share,Q=d.receive_coupon,W=d.share_type,K=d.g_sg_link_data,X=d.sg_gather_flag;(0,D.setGSgLinkData)({g_sg_link_data:K,poi_id_str:C}),Q&&Q.length>0&&this.onAutoReceiveCoupon(Q).then((function(e){e&&e.toast&&e.toast.length>0&&(t.receive_coupon_toast=e.toast)})).catch((function(){t.receive_coupon_toast="网络异常，请退出页面重试"})),"null"!==f&&"undefined"!==f||(f="");var Z=getApp();Z.isGoodsDetails=null,Z.backFromRestaurant=!1,this.sg_gather_flag=X?Number(X):ae.NORMAL,this.g_source=M,this.spuId=f,this.poiId=g,this.team_id=V,this.lxParams={channel_id:J||-999,cancel_from:T||-999,rule_id:Y||-999,teamId:V||-999,share_type:W||-999},this.abtest=H,this.poi_id_str=C,this.cat_id=S,this.utm_source=A,this.spu_list=q,this.hash_id=x,this.isShareBack=[!0,"true"].includes(z),this.isFromShareCardForFanpa=!(!T&&!V),L&&(this.orderShareParams={orderUserId:F,orderViewId:G}),this.setPopGroupALxGlobalParams({cancel_from:T||-999});var $=this.getCurrTag(e);(f||$)&&(this.onLoadFocus={spu_id:f,tag:$}),R&&Object.assign(this.onLoadFocus,{current_price:R}),"orders"===T&&(0,n.getStore)().dispatch((0,u.setRecipient)({id:0,phone:"",name:"",address:"",house_number:"",gender:"",latitude:"",longitude:""})),"newlandingpage"===T&&this.setData({cartExtra:{scene:T}}),this.extra&&this.extra.is_union_ditui;var ee=(0,p.handleExtraData)();if(ee&&ee.poi_id&&(g=ee.poi_id),this.loadFrom={poi_id:g,poi_id_str:C,cat_id:S,hash_id:x,spu_id:f,tag:y,from:T?T.replace(/[']+/g,""):"",scene:k},A&&(n.globalData.indexOnShowBackFromRestaurant=!0,n.globalData.poi_id=g,n.globalData.poi_id_str=C),k){var te=(decodeURIComponent(k).match(/poi!\w*/)||[])[0];if(te&&te.split("!")[1]){var oe=te.split("!")[1];this.poiId=oe||this.poiId}}var ie=N,re=null;O&&j&&f&&(re={need_add:O,sku_id:j,spu_id:f,auto_sku_count:B},B&&Number(B)>0&&(re.auto_sku_count=Number(B),ie=!0)),c.owlErrorManager.append({pageComponent:"restaurant",action:"onLoad",extroInfo:{}}),this.alertBind=this.alert.bind(this),n.eventBus.on("alert",this.alertBind),this.medQualityReport.markAPIRequest(),this.reload(),this.setData({msgRequestArgs:{wm_poi_id:g,poi_id_str:C,page_type:3},autoCart:ie?null:re,autoOpenCart:ie?re:null,urlExtraData:this.extra||{}}),n.eventBus.on("update-restaurant-coupon",this.updateCoupon)},onShow:function(){var e=this;return r(a().mark((function t(){var o,i,r,n;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,(0,T.getUnplFromRemote)();case 3:if(t.t0=t.sent,t.t0){t.next=6;break}t.t0=(0,T.getUnplFromStorage)();case 6:e.unpl=t.t0,t.next=12;break;case 9:t.prev=9,t.t1=t.catch(0),I.default.reportErrorInfo("get-unpl-failed",t.t1);case 12:if(e._lxPv(),o=getApp(),i=o.afterLoginAction,r=o.isGoodsDetails,n=o.backFromRestaurant,e.onBackFromShoppingGuide(),e.loginReload(),e.isGoToShopInnerSearch&&(e.isGoToShopInnerSearch=!1,e.onScan()),i!==Z&&i!==$){t.next=21;break}return t.next=21,e.reload();case 21:if((e[Z]||e[$])&&(i!==Z&&i!==$||(o.afterLoginAction="","function"==typeof e[i]&&(e[i](),e[$]="",e[Z]=""))),"activityBanner"===i&&(o.afterLoginAction="",e.reload()),!r){t.next=29;break}return o.afterLoginAction="",o.isGoodsDetails=!1,t.next=28,e.onCouponsRefresh();case 28:e.handlePoiCoupon();case 29:n&&(o.backFromRestaurant=!1,e.reload()),e._lxSearchEntranceView();case 31:case"end":return t.stop()}}),t,null,[[0,9]])})))()},loginReload:function(){var e=this;return r(a().mark((function t(){var o,i;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o=getApp(),"showDrugPremissionModalAction"!==(i=o.afterLoginAction)&&"submit"!==i&&"updatePoiCoupon"!==i&&"dituilogin"!==i){t.next=6;break}return"updatePoiCoupon"!==i&&"dituilogin"!==i||(getApp().afterLoginAction=""),t.next=5,e.reload();case 5:e.handlePoiCoupon();case 6:case"end":return t.stop()}}),t)})))()},onHide:function(){n.eventBus.off("alert",this.alertBind),this.closeGuide(),this.isFromShareCardForFanpa=!1},onUnload:function(){this.unload(),getApp().backFromRestaurant=!!this.hasRestaurantPage(),this.removeWmJuBaoPenData(),this.goToShopInnerSearch=!1,this.onGoToScan=!1,n.eventBus.off("update-restaurant-coupon",this.updateCoupon)},onShareAppMessage:function(e){var t={type:"restaurant"};I.default.raptorSetMetric("share_cnt",1,t),"menu"===e.from&&I.default.raptorSetMetric("share_menu_cnt",1,t);var a=((e||{}).target||{}).dataset||{},o=a.item,i=a.from,r=a.sharetype;if(o&&"floating-layer"===i)return{title:o.share_card_title,imageUrl:o.share_card_pic,path:o.share_wx_url};var n=this.data,s=n.shareCanvas2Img,u=(n.popGroupAData||{}).commonInfo;if("bottom-option"===r)return{title:u.sub_card_title,imageUrl:s,path:u.wx_path};var c=(u||{}).share_result;if("menu"===e.from&&"number"==typeof c)return{title:u.sub_card_title,imageUrl:s,path:u.wx_path};var d=this.pageName||"unknown";this._lxShareClick();var p="".concat(ee,"/pages/restaurant/restaurant?poi_id=").concat(this.poiId,"&poi_id_str=").concat(this.poi_id_str||"","&from=wxapp_").concat(d);return{title:this.shareData.title,imageUrl:this.shareData.imgUrl,path:"/pages/index/index?redirectUrl=".concat(encodeURIComponent(p),"&us=16007")}},handlePoiCoupon:function(){this.setData({handlePoiCouponUpdate:!this.data.handlePoiCouponUpdate})},onCouponsRefresh:function(){var e=this;return r(a().mark((function t(){var o,i;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,B({wm_poi_id:e.poiId,poi_id_str:e.poi_id_str,trace_tag:e.traceTagEnd({tgt_block:W}),extra:JSON.stringify(e.couponUseParams),team_id:e.team_id,isFromShareCardForFanpa:e.isFromShareCardForFanpa});case 3:o=t.sent,i=o.poi_info.poi_coupon.coupon_list,e.setPoiCoupons(i),e.error(),t.next=14;break;case 9:t.prev=9,t.t0=t.catch(0),t.t0.code,t.t0.message,t.t0.data;case 14:case"end":return t.stop()}}),t,null,[[0,9]])})))()},navigateToLogin:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{detail:{afterLoginAction:"",type:1}},t=e.detail,a=t.afterLoginAction,o=t.type;(0,n.Login)({type:o,afterLoginAction:a,poiId:this.poiId,login_entry:1})},validateShop:function(e){var a=this,o=e.is_in_delivery,i=e.status,r=!0;switch(this.error(),i){case ne:this._lxPoiAbnormalStatusView({pageStatus:0});break;case se:var s=getCurrentPages();(s[s.length-2]||{}).route.includes("goods-details/goods-details")||this.confirm({message:"商家已经下线，逛逛别家",textOK:"我知道了",ok:function(){a._goBack()}}),this._lxPoiAbnormalStatusView({pageStatus:1}),r=!1}if(o||this._lxPoiAbnormalStatusView({pageStatus:2}),r){var u=(0,n.getStore)().getState().poi.spuMap,c=Object.keys(u).filter((function(e){return e===a.spuId})),d=u[t(c,1)[0]];if(d){var p=d.min_price,l=d.status,h=(this.onLoadFocus||{}).current_price,g=void 0===h?"":h;switch(this.priceShare=g,this.priceCurrent=d.min_price,!0){case 1===l:this._lxPoiAbnormalStatusView({pageStatus:3});break;case-1===l:this._lxPoiAbnormalStatusView({pageStatus:4});break;case 3===l:this._lxPoiAbnormalStatusView({pageStatus:5});break;case g&&p>g:this.toast({message:"该商品优惠已结束，默认恢复原价，请以当前价格为准哦"}),this._lxPoiAbnormalStatusView({pageStatus:6});break;case g&&p<g:this.toast({message:"该商品有优惠哦，请以当前价格为准"}),this._lxPoiAbnormalStatusView({pageStatus:7})}}}},hasRestaurantPage:function(){var e=0;try{var t=getCurrentPages(),a=t[t.length-1].__route__,o=t.length-1>0?t.length-1:0;t.slice(0,o).forEach((function(t){t&&t.__route__===a&&(e+=1)}))}catch(t){e=0}return e},poiDataProcess:function(e){var t=this,a=e.poi_info,i=a.id,r=a.poi_id_str,s=a.discounts2,u=a.act_label_info,c=a.share_tip.share_info,d=c.title,p=c.icon,l=a.share_card_info,h=a.buz_type,g=a.cart_extend_info,_=a.order_preview_extend,f=a.additional_info,m=void 0===f?{}:f,S=m.mp_shop_yueshou,v=void 0===S?"":S,x=m.mp_shop_new,b=void 0===x?"":x,w=(l||{}).common_info;this.setDrugOwl(h),s.forEach((function(e){e.icon_url=N(e.icon_url,0,0,"o")})),this.poiId=i,this.poi_id_str=r||"",this.buz_type=h,this.setPoiID(i,r),this.loadedPoiData(e);var C=this.getStorageData();this.loadDialog(o({wm_poi_id:i,poi_id_str:r,page_type:3,extra:e.extra&&decodeURIComponent(e.extra)},C),h),this.shareData.title=d;var P=u&&u.map((function(e){return e.content})).join(";"),y=getCurrentPages(),T=(y[y.length-1]||{}).route,k={};if(g&&"string"==typeof g)try{k=JSON.parse(g||"{}")}catch(e){}var D={};if(_&&"string"==typeof _)try{D=JSON.parse(_||"{}")}catch(e){}return 9!==h&&this.sg_gather_flag&&this.checkGatherStatus(),this.isGatherPoi=9!==h&&e&&e.poi_info&&1===e.poi_info.poi_domain_type,this.setData({originPoiId:i,poi_id_str:r,shareCanvasConfig:{show:!(w&&2===w.share_result),pic_url:p||te,pic_url_default:te,pageName:T,bottom_txt:P,getCanvasShareImg:"getCanvasShareImgPoi"},buz_type:h,cardExtendInfo:k,orderPreviewExtend:D,mpShopYueshou:v,mpShopNew:"A"===b&&9!==h,isGatherPoi:this.isGatherPoi,isHideShopCart:this.isGatherPoi&&e&&e.poi_info&&e.poi_info.hide_shopping_car&&e.poi_info.status!==ne},(function(){t.pageMetricsHandler&&t.pageMetricsHandler.pointId&&t.pageMetricsHandler.add({step:3}).end(),I.default.raptorSetMetric("SG".concat(t.pageTokenMetric,"PageRenderSuccess"),1,{buzType:h,main:"main"})})),this.spu_list&&(this.setData({updateBuyAgain:!this.data.updateBuyAgain}),n.globalData.subWaimaiBuyAgainList=this.spu_list,this.spu_list=""),e},redirectToShoppingGuide:function(e){var t=e.redirectUrl,a=e.page_source,o=t&&t.includes("/package/shopping-guide/index");(25!==Number(a)||!t||this.data.hasLogin||o)&&25===Number(a)&&t&&!this.hasRedirectToShoppingGuide&&(this.hasRedirectToShoppingGuide=!0,this.data.hasLogin&&(0,P.default)(this.options),re({url:decodeURIComponent(t)}))},setDrugOwl:function(e){getApp().___source_BU=9===e?"drug":""},onPoiSwitch:function(e){var t=e.detail.currentTarget.dataset,a=t.poiid,o=t.poiIdStr,i=t.index;this.logPoiItemClick(i,this.dituiLxLab),this.redirectToPoi(a,o)},redirectToPoi:function(e,t){ie({url:"/pages/restaurant/restaurant?poi_id=".concat(e,"&poi_id_str=").concat(t||"","&extra=").concat(encodeURIComponent(JSON.stringify(this.couponUseParams)))})},onShowSwitchPoi:function(){this._logSwitchPoiClick(this.dituiLxLab),this.setData({isShowNearbyPoi:!0})},gotoMed:function(e){try{var t=e.poi_info||{},a=t.buz_type,o=t.scheme_v2;if(9===a&&o)wx.showLoading({title:"加载中...",content:"加载中..."}),getApp().__medRestaurantData=!0,ie({url:"".concat(o,"?").concat((0,y.setQueryString)(this.options)),notNeedAdapter:!0}),this.medQualityReport.reportPageRenderSuccess({buzType:a}),this.medQualityReport.reportAPIRequestSuccess({buzType:a}),this.loading(!1)}catch(e){I.default.reportErrorInfo("route-err-med-restaurant",JSON.stringify({err:e}))}},reload:function(){var e=this;return r(a().mark((function t(){var i,r,n,s,u,c,p,l,h,g,_,f,m,S,v,x,b;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.loading(!0),t.prev=1,e.redirectToShoppingGuide(e.options),i=e.orderShareParams||{},r=e.extra||{},e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:1}),t.next=8,e.onPreLoad(o(o({poi_id:e.poiId,poi_id_str:e.poi_id_str,spu_id:e.spuId,team_id:e.team_id,isOrderShare:e.orderShareParams},i),{},{extra:r,isFromShareCardForFanpa:e.isFromShareCardForFanpa}));case 8:n=t.sent,e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:2}),e.gotoMed(n),I.default.raptorSetMetric("SG".concat(e.pageTokenMetric,"APIRequestSucces"),1,{buzType:(n.poi_info||{}).buz_type,main:"main"}),e.medQualityReport.reportAPIRequestSuccess({buzType:(n.poi_info||{}).buz_type}),e.medQualityReport.reportPageRenderStart({buzType:(n.poi_info||{}).buz_type}),(s=n.global_tips&&n.global_tips.page_toast)&&e.alert({message:s}),e.stids=n&&n.api_response_extra_info&&n.api_response_extra_info.api_stids?n.api_response_extra_info.api_stids:-999,n&&n.poiInfo&&n.poiInfo.change_poi_button&&e._logSwitchPoiView(e.dituiLxLab),n&&n.poi_info&&n.poi_info.change_poi_button&&e._logSwitchPoiView(e.dituiLxLab),u=n.poi_info,c=u.status,p=u.name,l=u.is_in_delivery,h=u.share_card_info,g=u.surprise_coupon_list,_=u.share_toast,f=n.global_toast,m=n.food_spu_tags,_?e.toast({message:_}):e.setListOfCouponPacket(g),n.food_spu_tags=e.setCombineDataToSpu(m),e.setNavigationBarTitle({title:p}),e.setPopGroupAData(o(o({},h),{},{dialog_type:"poi",dialog_source:"restaurant"})),e.poiDataProcess(n),e.handleOnShowMenu(),e.activityToastHandle(n),S={};try{n.extra&&(S=JSON.parse(decodeURIComponent(n.extra||"{}")))}catch(e){I.default.reportErrorInfo("ditui-activity-dialog",JSON.stringify({codeTag:"restaurant:reload",stackTrace:e,extra:n.extra}))}e.setData({matchAB:S.use_dynamic_label}),f&&e.toast({message:f});try{e.handlePoiCoupon()}catch(e){}e.validateShop({is_in_delivery:l,status:c}),e.showGuide(),t.next=67;break;case 36:t.prev=36,t.t0=t.catch(1),e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:"err_end"}).end(),v=t.t0.code,x=t.t0.message,408===(b=v)||806===b?(e.medQualityReport.reportAPIRequestSuccess(),e.medQualityReport.reportPageRenderStart(),e.medQualityReport.reportPageRenderSuccess()):b?e.medQualityReport.reportAPIRequestFailure({exp_code:b||-1,exp_msg:x||""}):(b=-999,e.medQualityReport.reportPageRenderFailure({exp_code:-999,exp_msg:x||""})),t.t1=b,t.next=1===t.t1?45:513001===t.t1?49:77===t.t1?51:1001===t.t1?53:t.t1===X?55:t.t1===K?59:62;break;case 45:return e.error({textOK:"回到首页3",message:"链接已失效",ok:function(){clearTimeout(e.backToIndexTimer),oe({url:"/pages/index/index"})}}),e.backToIndexInterval(),e._lxPoiAbnormalStatusView({pageStatus:8}),t.abrupt("break",65);case 49:return e._lxPoiAbnormalStatusView({pageStatus:0}),t.abrupt("break",65);case 51:return e.error({img:"no-shop",message:x||"附近暂无相关门店提供服务",textOK:"去逛逛",ok:function(){oe({url:"/pages/index/index"})}}),t.abrupt("break",65);case 53:return e.error({img:"no-business",message:x||"附近暂无相关门店提供服务",textOK:"逛逛首页",ok:function(){oe({url:"/pages/index/index"})}}),t.abrupt("break",65);case 55:return e.error({message:"发现异常，请登录后在试",textOK:"点击重试",ok:function(){e.reload()}}),e[$]=e.reload,e[Z]=e.reload,t.abrupt("break",65);case 59:return e[$]=e.reload,e[Z]=e.reload,t.abrupt("break",65);case 62:return e.error({message:(0,d.default)(b,"啊哦，出错了，请重试"),textOK:"重新加载",ok:function(){e.reload()}}),e._lxPoiAbnormalStatusView({pageStatus:8}),t.abrupt("break",65);case 65:[513001,1001,X,K].includes(b)?e.perfAddBusinessError&&e.perfAddBusinessError():e.perfAddTechnicalError&&e.perfAddTechnicalError(),b?I.default.raptorSetMetric("SGWXRestuarantFoodAPIRequestFail",1,{code:b,message:x}):I.default.reportErrorInfo("GWXRestuarantFoodReqJsError",t.t0);case 67:return t.prev=67,e.loading(!1),e.setData({dataIsLoaded:!0}),t.finish(67);case 71:case"end":return t.stop()}}),t,null,[[1,36,67,71]])})))()},setCombineDataToSpu:function(e){var t=this,a=e&&e[0]&&e[0].tags?e[0].tags:[],o=a&&a[0]?a[0]:{};return o.extra&&(o.searchRecommendCollocateCard&&o.searchRecommendCollocateCard.spus&&o.searchRecommendCollocateCard.spus.forEach((function(e){e._spu_search_type=1,e._isAggregation=!0})),a=(a=a.map((function(e){return e.spus=e.spus.map((function(e){return e.id===+t.spuId?(e._spu_search_type=0,e._combine_card=o.searchRecommendCollocateCard?o.searchRecommendCollocateCard:{}):e._spu_search_type=2,e._isAggregation=!0,e})),e}))).filter((function(e){return!e.extra||e.extra&&e.spus.length})),e[0].tags=a),e},backToIndexInterval:function(){var e=this,t=3;this.backToIndexTimer=setTimeout(function a(){(t-=1)<=0?oe({url:"/pages/index/index"}):(e.setData({"error.textOK":"回到首页".concat(t)}),e.backToIndexTimer=setTimeout(a.bind(e),1e3))}.bind(this),1e3)},setShareImgUrl:function(e){this.shareData.imgUrl=e.detail.path},_goBack:function(){var e=!1;try{var t=getCurrentPages();if(t.length>1)for(var a=t.length-2;a>-1;--a){var o=t[t.length-1]||{};if(e="index"===o.pageName||-1!==o.__route__.indexOf("pages/index"))break}}catch(e){}e?wx.navigateBack():oe({url:"/pages/index/index"})},showGuide:function(){var e=this;setTimeout((function(){e.setData({isShowGuide:!0})}),3e3)},closeGuide:function(){this.setData({isShowGuide:!1})},onCartUpdate:function(e){var t=this,a=e.detail;this.alreadySelecCount||this.initTagMap();var o={},i=a.skuCountMap,r=a.countMap,n=a.productList,s=this.data||{},u=s.modalFood,c=u.activeSku,d=void 0===c?0:c,p=u.activeAttrs,l=void 0===p?[]:p,h=s.modalFood;(n||[]).forEach((function(e){var a=e.tagBelongTo,i=e.count,r=e.attrs,n=e.sku_id,s=r.map((function(e){return e.id})),u=l.map((function(e){return e.id})),c=(0,k.arraysEqualIgnoreOrder)(s,u);if(n===d&&c&&(h.activeCount=i),a in t.alreadySelecCount){var p=t.alreadySelecCount[a];o[a]?o[a].count+=i:o[a]={count:i},p.parent&&(o[p.parent]?o[p.parent].count+=i:o[p.parent]={count:i})}})),this.setData({cart:n,cartCountMap:r,skuCountMap:i,alreadySelecCount:o,modalFood:h})},initTagMap:function(){var e=(0,n.getStore)().getState().poi.food_spu_tags,t={};(e||[]).forEach((function(e){t[e.tag]={count:0,parent:null},e.tags&&e.tags.length>0&&e.tags.forEach((function(a){t[a.tag]={count:0,parent:e.tag}}))})),this.alreadySelecCount=t},showToast:function(e){this.toast({message:e.detail,duration:2e3})},handleMsgBox:function(e){var t=[];t.push(e),this.setData({msgRequestArgs:{wm_poi_id:this.poiId,poi_id_str:this.poi_id_str,page_type:3},isShowMsgBox:!0,msgRes:t})},onScanSuccess:function(e){var t=this;j({wm_poi_id:this.poiId,poi_id_str:this.poi_id_str,upc_code:e}).then((function(a){var o=(a||{}).scan_product_info,i=void 0===o?[]:o;if(t._lxScanResultView({scan_product_info:i,upc_code:e}),i&&i.length){(0,n.getStore)().dispatch((0,s.productsCollect)({data:i}));var r=!1;1===i.length&&(i[0].skus&&1===i[0].skus.length&&i[0].attrs&&0===i[0].attrs.length?(r=!1,t.addScanGoods(i[0].skus[0])):r=!0),(i.length>1||r)&&t.setData({scanGoodList:i,showScanGoodsModule:!0})}else t.setData({showScanNoGoodsModule:!0})})).catch((function(){t._lxScanResultView({upc_code:e}),t.toast({message:"网络异常，请您稍后重试！"})}))},addScanGoods:function(e){var t=this;return r(a().mark((function o(){var i,r,n;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=e.id,r=e.attrs,a.prev=1,t.onSpreadCart({detail:i}),a.next=5,(0,w.addOpration)({id:i,attrs:r},t.data.skuCountMap);case 5:(n=a.sent)===w.ADD_STATUS.LIMIT?t.toast({message:"商品已达库存上限"}):n===w.ADD_STATUS.SUCC&&t.toast({message:"已为您成功加购扫描商品"}),a.next=11;break;case 9:a.prev=9,a.t0=a.catch(1);case 11:case"end":return a.stop()}}),o,null,[[1,9]])})))()},onSpreadCart:function(e){this.setData({scanAddGoods:{spreadCart:!0,id:e.detail}})},onScan:function(){var e=this;this.onGoToScan=!0,this.setData({scanAddGoods:{spreadCart:!1,id:null}}),wx.scanCode({scanType:["barCode"],success:function(t){e.onScanSuccess(t.result)},fail:function(t){"scanCode:fail cancel"!==t.errMsg&&(e.setData({showScanNoGoodsModule:!0}),e._lxScanResultView())}})},onCloseScanGoodsDialog:function(){this.setData({scanGoodList:null,showScanGoodsModule:!1})},onCloseScanNoGoodsDialog:function(){this.setData({showScanNoGoodsModule:!1})},showScanModalFood:function(){this.isScanShowModalFood=!0},goToShopInnerSearch:function(){this.isGoToShopInnerSearch=!0},displayCouponPacket:function(){this.setData({showCouponPacket:!0})},hiddenCouponPacket:function(){this.setData({showCouponPacket:!1})},setListOfCouponPacket:function(e){(e||[]).length<1?this.setData({showCouponPacket:!1,listOfCouponPacket:[]}):this.setData({showCouponPacket:!0,listOfCouponPacket:e})},handleNavBackClick:function(){var e=getCurrentPages(),t=e.findIndex((function(e){return e&&e.route&&e.route.includes("pages/index/index")}));t>-1&&this.isShareBack?wx.navigateBack({delta:e.length-t-1}):wx.navigateBack()},handleSetStatusBarAndNavHeight:function(e){var t=(e.detail||{}).height;this.setData({statbarAndNavHeight:t||100})},handlePullingUp:function(){this.isUp=2},hanlePullingDown:function(){this.isUp=1},handleDragEnd:(0,A.debounce)((function(e){var t=this,a=(e.detail||{}).scrollTop;this.data.mpShopNew&&!this.data.pageScrollError&&(0===a&&!1===this.data.resBoydScrollY&&2===this.isUp&&this.setData({resBoydScrollY:!0},(function(){t.handleScrollViewToHideHeader()})),this.handleDragUpEndAndDataUpdate(a))}),300),handleDragUpEndAndDataUpdate:function(e){var t=this,a=function(){e>0&&!1===t.data.resBoydScrollY&&[void 0,0].includes(t.tagIndex)&&[0,-1].includes(t.subTagIndex)&&1===t.isUp&&t.handleScrollViewToTop()};t.getPreDataReady?a():n.eventBus.on("cacheHandleHeaderScroll",a)},handleScrollFirst:function(e){var t=this,a=(e.detail||{}).scrollTop;this.isUp=0,this.data.mpShopNew&&(0===a&&this.data.pageScrollTop>0&&this.handleScrollViewToTop(),a>0&&0===this.data.pageScrollTop&&this.setData({resBoydScrollY:!0},(function(){t.handleScrollViewToHideHeader()})))},_getPageScrollToTopValue:function(e,t){var a=this.data,o=a.poiInfo,i=a.showNewCoupon;return e&&e.height?e.height+(t&&t.height?t.height:0):o&&1===o.poi_domain_type?114:i?184:130},handleScrollViewToHideHeader:function(){var e=this;if(e.isGatherPoi){var t=e.createSelectorQuery();return t.select("#pageWrapperScroll").node(),t.select("#header >>> .main-header").boundingClientRect(),t.select("#header >>> .new-user-coupon-tag").boundingClientRect(),void t.exec((function(t){if(Array.isArray(t)&&t.length>0&&t[0]&&t[0].node){var a=e._getPageScrollToTopValue(t[1],t[2]);t[0].node.decelerationDisabled=!1,e.setData({containerScrollTop:a,resBoydScrollY:!1,sgScrollViewScrollY:!0,pageScrollTop:10,pageScrollError:!1})}else e.setData({resBoydScrollY:!1,sgScrollViewScrollY:!0,pageScrollTop:10,pageScrollError:!0})}))}this.setData({containerScrollTop:this.data.showNewCoupon?184:130,resBoydScrollY:!1,sgScrollViewScrollY:!0,pageScrollTop:10,pageScrollError:!1})},handleScrollViewToTop:function(){var e=this;this.setData({resBoydScrollY:!0},(function(){e.setData({containerScrollTop:0,resBoydScrollY:!1,sgScrollViewScrollY:!1,pageScrollTop:0})}))},handleSetNewCouponStatus:function(e){var t=(e.detail||{}).showNewCoupon;this.setData({showNewCoupon:t})},onMagicCouponClick:function(e){var t=this.selectComponent("#magic-coupon-float-layer");t&&"function"==typeof t.showMagicCouponFloatLayer&&t.showMagicCouponFloatLayer(e,{extra:this.extra})},onMagicCouponRefresh:function(e){e&&e.detail&&e.detail.magic_coupon&&this.updateMagicCoupon(e.detail.magic_coupon)},finishAutoAdd:function(){this.receive_coupon_toast&&wx.showToast({title:this.receive_coupon_toast,icon:"none",duration:3e3})},checkGatherStatus:function(){this.sg_gather_flag===ae.SG_GATHER_FAIL&&wx.showToast({title:"该商品已售完，请重新选择",icon:"none",duration:3e3})},onModalShownChange:function(e){(e.detail||{}).modalShown}};(0,n.InitPage)(U((0,l.default)(ue),H((function(e){var t=e.poi,a=t.id,o=t.poi_id_str,i=t.data,r=e.user.token,n=e.showModule,s=i||{},u=s.invite_coupon_act,c=s.merchantToolPoster,d=s.poi_info,p=s.shopping_cart,l=u&&u.inviteFriendsActStreamer||null,h=u&&u.activityId||null;return{hasLogin:Boolean(r),activityId:h,activityBannerlxProps:{poi_id:z(a,o)||"",activity_id:h},showModule:n,poiId:a,poi_id:a,poi_id_str:o,poiInfo:d||null,shopping_cart:p||null,inviteFriendsActStreamer:l,merchantToolPoster:c||null}}),(function(e){return{setPoiID:function(t,a){e((0,s.setid)({id:t,poi_id_str:a}))},loadedPoiData:function(t){e((0,s.loaded)({data:t}))},setRecipient:function(t){e((0,u.setRecipient)(t))},setProducts:function(t){e((0,s.products_v2)({data:t}))},unload:function(){e((0,s.exit)()),(0,D.clearSgPoiLinkData)({poiIdStr:this.poi_id_str})},setPoiCoupons:function(t){e((0,s.setPoiCoupons)({data:{coupons:t}}))},updateMagicCoupon:function(t){e((0,s.updateMagicCoupon)({data:{magic_coupon:t}}))}}})),V,_.default,h.default,g.default,G,L,q,F,R.submitForPage,f.default,S.default,v.default,n.perfPage,m.default,x.default,M));
},{isPage:true,isComponent:true,currentFile:'sub-trade/restaurant/restaurant.js'});require("sub-trade/restaurant/restaurant.js");$gwx16_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_4 || [];
function gz$gwx16_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'content'])
Z([[2,'&&'],[[7],[3,'productList']],[[6],[[7],[3,'productList']],[3,'length']]])
Z([[7],[3,'productList']])
Z([3,'index'])
Z([3,'food-info'])
Z([3,'spu-tag-container'])
Z([[6],[[7],[3,'item']],[3,'promotion_info']])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'skus']],[3,'length']],[1,1]],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'spec']]])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'skus']],[3,'length']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'attrs']],[3,'length']],[1,0]]])
Z([3,'food-item-price-info'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,0]])
Z([[2,'?:'],[[2,'!='],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'price']],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'origin_price']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'origin_price']],[1,'']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'price']])
Z([3,'f32'])
Z([[2,'?:'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'unit']],[1,'']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'unit']],[1,'份']]],[[2,'+'],[1,'/'],[[6],[[7],[3,'item']],[3,'unit']]],[1,'']])
Z(z[10])
Z(z[11])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'rise']],[1,'']],[[6],[[7],[3,'item']],[3,'textOriginPrice']],[1,'']])
Z([[6],[[7],[3,'item']],[3,'min_price']])
Z(z[14])
Z([[2,'+'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'rise']],[[6],[[7],[3,'item']],[3,'rise']],[1,'']],[[2,'?:'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'unit']],[1,'']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'unit']],[1,'份']]],[[2,'+'],[1,'/'],[[6],[[7],[3,'item']],[3,'unit']]],[1,'']]])
Z([3,'onClickAddFood'])
Z([3,'onClickChooseFood'])
Z([3,'showModalNonsale'])
Z([3,'scan'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[7],[3,'poiStatus']])
Z([[7],[3,'skuCountMap']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_4=true;
var x=['./sub-trade/restaurant/scan-goods-module/index.wxml','../../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_4_1()
var oXH=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var lYH=_v()
_(r,lYH)
if(_oz(z,0,e,s,gg)){lYH.wxVkey=1
var aZH=_n('view')
_rz(z,aZH,'class',1,e,s,gg)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,2,e,s,gg)){t1H.wxVkey=1
}
var e2H=_v()
_(aZH,e2H)
var b3H=function(x5H,o4H,o6H,gg){
var c8H=_n('view')
_rz(z,c8H,'class',5,x5H,o4H,gg)
var o0H=_n('view')
_rz(z,o0H,'class',6,x5H,o4H,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,7,x5H,o4H,gg)){cAI.wxVkey=1
}
var oBI=_v()
_(o0H,oBI)
if(_oz(z,8,x5H,o4H,gg)){oBI.wxVkey=1
}
cAI.wxXCkey=1
oBI.wxXCkey=1
_(c8H,o0H)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,9,x5H,o4H,gg)){h9H.wxVkey=1
var lCI=_mz(z,'flash-price',['class',10,'disabled',1,'originPrice',2,'price',3,'size',4,'unit',5],[],x5H,o4H,gg)
_(h9H,lCI)
}
else{h9H.wxVkey=2
var aDI=_mz(z,'flash-price',['class',16,'disabled',1,'originPrice',2,'price',3,'size',4,'unit',5],[],x5H,o4H,gg)
_(h9H,aDI)
}
var tEI=_mz(z,'food-count-unit',['bind:onClickAddFood',22,'bind:onClickChooseFood',1,'bind:showModalNonsale',2,'foodItem',3,'index',4,'item',5,'poiStatus',6,'skuCountMap',7],[],x5H,o4H,gg)
_(c8H,tEI)
h9H.wxXCkey=1
h9H.wxXCkey=3
h9H.wxXCkey=3
_(o6H,c8H)
return o6H
}
e2H.wxXCkey=4
_2z(z,3,b3H,e,s,gg,e2H,'item','index','index')
t1H.wxXCkey=1
_(lYH,aZH)
}
lYH.wxXCkey=1
lYH.wxXCkey=3
oXH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-trade/restaurant/scan-goods-module/index.wxml'] = [$gwx16_XC_4, './sub-trade/restaurant/scan-goods-module/index.wxml'];else __wxAppCode__['sub-trade/restaurant/scan-goods-module/index.wxml'] = $gwx16_XC_4( './sub-trade/restaurant/scan-goods-module/index.wxml' );
	;__wxRoute = "sub-trade/restaurant/scan-goods-module/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-trade/restaurant/scan-goods-module/index.js";define("sub-trade/restaurant/scan-goods-module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,o=e(require("../../../pages/component_base.js")),t=e(require("../../../utils/mix.js")),i={properties:{isShow:{type:Boolean,value:!1},productList:{type:Array,value:[]},poiStatus:Number,cartCountMap:{type:Object,value:{}},skuCountMap:{type:Object,value:{}}},methods:{closeDialog:function(){this.triggerEvent("onCloseScanGoodsDialog")},onClickAddFood:function(e){this.triggerEvent("onCloseScanGoodsDialog"),this.triggerEvent("onClickAddFood",e.detail),this.triggerEvent("onSpreadCart",e.detail.id)},onClickChooseFood:function(e){this.triggerEvent("onCloseScanGoodsDialog"),this.triggerEvent("onClickChooseFood",e.detail,!0)},showModalNonsale:function(e){this.triggerEvent("onCloseScanGoodsDialog"),this.triggerEvent("showModalNonsale",e.detail)}}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component((0,t.default)(i,o.default));
},{isPage:false,isComponent:true,currentFile:'sub-trade/restaurant/scan-goods-module/index.js'});require("sub-trade/restaurant/scan-goods-module/index.js");$gwx16_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_5 || [];
function gz$gwx16_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_5=true;
var x=['./sub-trade/restaurant/scan-no-goods-module/index.wxml','../../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_5_1()
var bGI=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var oHI=_v()
_(r,oHI)
if(_oz(z,0,e,s,gg)){oHI.wxVkey=1
}
oHI.wxXCkey=1
bGI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-trade/restaurant/scan-no-goods-module/index.wxml'] = [$gwx16_XC_5, './sub-trade/restaurant/scan-no-goods-module/index.wxml'];else __wxAppCode__['sub-trade/restaurant/scan-no-goods-module/index.wxml'] = $gwx16_XC_5( './sub-trade/restaurant/scan-no-goods-module/index.wxml' );
	;__wxRoute = "sub-trade/restaurant/scan-no-goods-module/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-trade/restaurant/scan-no-goods-module/index.js";define("sub-trade/restaurant/scan-no-goods-module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../pages/component_base.js")),i=e(require("../../../utils/mix.js")),o=require("../../../adapter/index.js").wxAPI.navigateTo,r={properties:{isShow:{type:Boolean,value:!1},poiId:{type:String},poiIdStr:{type:String},jumpScheme:{type:String,value:""}},methods:{closeDialog:function(){this.triggerEvent("onCloseScanNoGoodsDialog")},onScan:function(){this.triggerEvent("onScan"),this.triggerEvent("onCloseScanNoGoodsDialog")},goShopSearch:function(){var e="";this.data.poiIdStr&&(e="&poi_id_str=".concat(this.data.poiIdStr));var t="/package/shop-inner-search/shop-inner-search?poi_id=".concat(this.data.poiId).concat(e);this.properties.jumpScheme?o({url:"/sub_medicine_pages/medicine".concat(this.properties.jumpScheme),notNeedAdapter:!0}):o({url:t}),this.triggerEvent("goToShopInnerSearch"),this.triggerEvent("onCloseScanNoGoodsDialog")}}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component((0,i.default)(r,t.default));
},{isPage:false,isComponent:true,currentFile:'sub-trade/restaurant/scan-no-goods-module/index.js'});require("sub-trade/restaurant/scan-no-goods-module/index.js");$gwx16_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_6 || [];
function gz$gwx16_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pulldown'])
Z([[2,'||'],[[2,'==='],[[7],[3,'pullDownStatus']],[1,0]],[[2,'==='],[[7],[3,'pullDownStatus']],[1,1]]])
Z([[2,'==='],[[7],[3,'pullDownStatus']],[1,2]])
Z([[2,'==='],[[7],[3,'pullDownStatus']],[1,3]])
Z([[2,'==='],[[7],[3,'pullDownStatus']],[1,4]])
Z([[2,'==='],[[7],[3,'pullDownStatus']],[1,5]])
Z([3,'_onTouchEnd'])
Z([3,'_onTouchMove'])
Z([3,'_onTouchStart'])
Z([3,'_onScroll'])
Z([3,'_onScrollToLower'])
Z([3,'scroll-view'])
Z([3,'600'])
Z([[7],[3,'focusToId']])
Z([[7],[3,'scrollTop']])
Z([[7],[3,'scrollY']])
Z([3,'sticky'])
Z([3,'header'])
Z([3,'content'])
Z([3,'footer'])
Z([3,'pullup'])
Z([[2,'||'],[[2,'==='],[[7],[3,'pullUpStatus']],[1,0]],[[2,'==='],[[7],[3,'pullUpStatus']],[1,1]]])
Z([[2,'==='],[[7],[3,'pullUpStatus']],[1,2]])
Z([[2,'==='],[[7],[3,'pullUpStatus']],[1,3]])
Z([[2,'==='],[[7],[3,'pullUpStatus']],[1,4]])
Z([[2,'==='],[[7],[3,'pullUpStatus']],[1,5]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_6=true;
var x=['./sub-trade/restaurant/sg-scroll-view/sg-scroll-view.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_6_1()
var oJI=_n('view')
_rz(z,oJI,'class',0,e,s,gg)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,1,e,s,gg)){fKI.wxVkey=1
}
var cLI=_v()
_(oJI,cLI)
if(_oz(z,2,e,s,gg)){cLI.wxVkey=1
}
var hMI=_v()
_(oJI,hMI)
if(_oz(z,3,e,s,gg)){hMI.wxVkey=1
}
var oNI=_v()
_(oJI,oNI)
if(_oz(z,4,e,s,gg)){oNI.wxVkey=1
}
var cOI=_v()
_(oJI,cOI)
if(_oz(z,5,e,s,gg)){cOI.wxVkey=1
}
fKI.wxXCkey=1
cLI.wxXCkey=1
hMI.wxXCkey=1
oNI.wxXCkey=1
cOI.wxXCkey=1
_(r,oJI)
var oPI=_mz(z,'scroll-view',['enableBackToTop',-1,'bind:touchend',6,'bind:touchmove',1,'bind:touchstart',2,'bindscroll',3,'bindscrolltolower',4,'class',5,'lowerThreshold',6,'scrollIntoView',7,'scrollTop',8,'scrollY',9],[],e,s,gg)
var lQI=_n('view')
var aRI=_n('slot')
_rz(z,aRI,'name',16,e,s,gg)
_(lQI,aRI)
var tSI=_n('slot')
_rz(z,tSI,'name',17,e,s,gg)
_(lQI,tSI)
var eTI=_n('slot')
_rz(z,eTI,'name',18,e,s,gg)
_(lQI,eTI)
var bUI=_n('slot')
_rz(z,bUI,'name',19,e,s,gg)
_(lQI,bUI)
_(oPI,lQI)
_(r,oPI)
var oVI=_n('view')
_rz(z,oVI,'class',20,e,s,gg)
var xWI=_v()
_(oVI,xWI)
if(_oz(z,21,e,s,gg)){xWI.wxVkey=1
}
var oXI=_v()
_(oVI,oXI)
if(_oz(z,22,e,s,gg)){oXI.wxVkey=1
}
var fYI=_v()
_(oVI,fYI)
if(_oz(z,23,e,s,gg)){fYI.wxVkey=1
}
var cZI=_v()
_(oVI,cZI)
if(_oz(z,24,e,s,gg)){cZI.wxVkey=1
}
var h1I=_v()
_(oVI,h1I)
if(_oz(z,25,e,s,gg)){h1I.wxVkey=1
}
xWI.wxXCkey=1
oXI.wxXCkey=1
fYI.wxXCkey=1
cZI.wxXCkey=1
h1I.wxXCkey=1
_(r,oVI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-trade/restaurant/sg-scroll-view/sg-scroll-view.wxml'] = [$gwx16_XC_6, './sub-trade/restaurant/sg-scroll-view/sg-scroll-view.wxml'];else __wxAppCode__['sub-trade/restaurant/sg-scroll-view/sg-scroll-view.wxml'] = $gwx16_XC_6( './sub-trade/restaurant/sg-scroll-view/sg-scroll-view.wxml' );
	;__wxRoute = "sub-trade/restaurant/sg-scroll-view/sg-scroll-view";__wxRouteBegin = true;__wxAppCurrentFile__="sub-trade/restaurant/sg-scroll-view/sg-scroll-view.js";define("sub-trade/restaurant/sg-scroll-view/sg-scroll-view.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../utils/ipx.js"),e=require("../../../utils/rpxTranslate.js");require("../../../npm/@sgfe/sg-replace-comp/index.js").component({options:{multipleSlots:!0},properties:{pullText:{type:String,value:"下拉可以刷新"},releaseText:{type:String,value:"松开立即刷新"},loadingText:{type:String,value:"正在刷新数据中"},finishText:{type:String,value:"刷新完成"},nomoreText:{type:String,value:"已经全部加载完毕"},pullDownHeight:{type:Number,value:60},refreshing:{type:Boolean,value:!1,observer:"_onRefreshFinished"},nomore:{type:Boolean,value:!1},isBottom:{type:Boolean,value:!1},isTop:{type:Boolean,value:!1},scrollTop:{type:Number,value:0},focusToId:{type:String,value:""},isTagHasMore:{type:Boolean,value:!1},scrollY:{type:Boolean,value:!1},mpShopNew:{type:Boolean,value:!1},pageScrollTop:{type:Number,value:0},tagIndex:{type:Number,value:0},subIndex:{type:Number,value:0}},data:{pullDownStatus:0,lastScrollEnd:0,bottomHeight:0},created:function(){this.pullHeightStart=0,this.pullHeight=0,this.isIpx=t(),this.isUp=0},methods:{_onScrollToLower:function(t){this.triggerEvent("scrolltolower",t)},_onScrollToUpper:function(t){this.triggerEvent("scrolltoupper",t)},_onScroll:function(t){this.triggerEvent("scroll",t.detail);var e=this.data.pullDownStatus;if(3!==e&&4!==e){var i,s=this.properties.pullDownHeight,l=t.detail.scrollTop;e!==(i=l<-1*s?2:l<0?1:0)&&this.setData({pullDownStatus:i})}},_onTouchEnd:function(t){var e=this;if(!this.data.mpShopNew||0!==this.data.pageScrollTop||0!==this.data.tagIndex||![0,void 0,-1].includes(this.data.subIndex)){if(this.isUp,1===this.isUp)2===this.data.pullDownStatus?(this.setData({pullDownStatus:3}),this.properties.refreshing=!0,setTimeout((function(){e.triggerEvent("pulldownrefresh")}),300)):this.data.refreshing||this.setData({pullDownStatus:0,pullUpStatus:0,pullHeight:0,bottomHeight:0});else if(2===this.isUp){2===this.data.pullUpStatus?(this.setData({pullUpStatus:3,bottomHeight:40}),this.properties.refreshing=!0,setTimeout((function(){e.triggerEvent("pulluprefresh")}),300)):this.data.refreshing||this.setData({pullDownStatus:0,pullUpStatus:0,pullHeight:0,bottomHeight:0})}this.isUp=0}},_onTouchMove:function(t){var i=t.touches,s={};if(this.pullHeight=i[0].clientY-this.pullHeightStart,this.pullHeight>=0?this.isUp=1:this.isUp=2,1===this.isUp){if(this.triggerEvent("hanlePullingDown"),0===this.data.tagIndex&&[0,void 0,-1].includes(this.data.subIndex)&&this.data.scrollTop<=e(80,"px")&&0===this.data.pageScrollTop)return;var l=this.data.pullDownStatus;if(3===l||4===l)return;var a,o=2*this.properties.pullDownHeight;l!==(a=this.pullHeight>o?2:this.pullHeight<o?1:0)&&Object.assign(s,{pullDownStatus:a}),this.pullHeight>0&&Object.assign(s,{pullHeight:100,bottomHeight:0})}else if(2===this.isUp){if(this.triggerEvent("handlePullingUp"),this.data.mpShopNew&&0===this.data.pageScrollTop)return;if(this.data.isTagHasMore)return;var p=this.data.pullUpStatus;if(3===p||4===p)return;var u,r=2*this.properties.pullDownHeight;p!==(u=this.pullHeight<-1*r?2:this.pullHeight<0?1:0)&&Object.assign(s,{pullUpStatus:u}),this.pullHeight<0&&Object.assign(s,{bottomHeight:40,pullHeight:0})}this.setData(s)},_onTouchStart:function(t){var e=t.touches;this.pullHeightStart=e[0].clientY},_onRefreshFinished:function(t,e){var i=this;!0===e&&!1===t&&(this.properties.isTop?this.setData({pullDownStatus:4,pullUpStatus:5,lastScrollEnd:0}):this.properties.isBottom?this.setData({pullDownStatus:5,pullUpStatus:4,lastScrollEnd:0}):this.setData({pullDownStatus:4,pullUpStatus:4,lastScrollEnd:0}),this.properties.isTop=!1,this.properties.isBottom=!1,setTimeout((function(){i.setData({pullDownStatus:0,pullUpStatus:0,pullHeight:0,bottomHeight:0})}),500))}}});
},{isPage:false,isComponent:true,currentFile:'sub-trade/restaurant/sg-scroll-view/sg-scroll-view.js'});require("sub-trade/restaurant/sg-scroll-view/sg-scroll-view.js");$gwx16_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_7 || [];
function gz$gwx16_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content'])
Z([[7],[3,'loc']])
Z([3,'onScrollBottom'])
Z([3,'content-list'])
Z([3,'120'])
Z([3,'poi-list'])
Z([[2,'&&'],[[6],[[7],[3,'list']],[3,'length']],[[7],[3,'loc']]])
Z([3,'index'])
Z([3,'poi'])
Z([[7],[3,'list']])
Z([[6],[[7],[3,'poi']],[3,'id']])
Z([3,'onPoiSwitch'])
Z(z[8])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'poi']],[3,'poi_id_str']])
Z(z[10])
Z([3,'poi-tag'])
Z([[6],[[7],[3,'poi']],[3,'wm_poi_score']])
Z([3,'poi-price-content'])
Z([3,'poi-price'])
Z([[6],[[7],[3,'poi']],[3,'min_price_tip']])
Z([[6],[[7],[3,'poi']],[3,'shipping_fee_tip']])
Z([[6],[[7],[3,'poi']],[3,'origin_shipping_fee_tip']])
Z([3,'poi-delivery'])
Z([[6],[[7],[3,'poi']],[3,'delivery_time_tip']])
Z([[6],[[7],[3,'poi']],[3,'distance']])
Z([[2,'!'],[[7],[3,'hasNextNearPois']]])
Z([[7],[3,'hasLoaded']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_7=true;
var x=['./sub-trade/restaurant/switch-poi/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_7_1()
var c3I=_n('view')
_rz(z,c3I,'class',0,e,s,gg)
var o4I=_v()
_(c3I,o4I)
if(_oz(z,1,e,s,gg)){o4I.wxVkey=1
}
var l5I=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',2,'class',1,'lowerThreshold',2],[],e,s,gg)
var a6I=_n('view')
_rz(z,a6I,'class',5,e,s,gg)
var t7I=_v()
_(a6I,t7I)
if(_oz(z,6,e,s,gg)){t7I.wxVkey=1
var b9I=_v()
_(t7I,b9I)
var o0I=function(oBJ,xAJ,fCJ,gg){
var hEJ=_mz(z,'view',['bindtap',11,'class',1,'data-index',2,'data-poi-id-str',3,'data-poiid',4],[],oBJ,xAJ,gg)
var oFJ=_n('view')
_rz(z,oFJ,'class',16,oBJ,xAJ,gg)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,17,oBJ,xAJ,gg)){cGJ.wxVkey=1
}
var oHJ=_n('view')
_rz(z,oHJ,'class',18,oBJ,xAJ,gg)
var lIJ=_n('view')
_rz(z,lIJ,'class',19,oBJ,xAJ,gg)
var aJJ=_v()
_(lIJ,aJJ)
if(_oz(z,20,oBJ,xAJ,gg)){aJJ.wxVkey=1
}
var tKJ=_v()
_(lIJ,tKJ)
if(_oz(z,21,oBJ,xAJ,gg)){tKJ.wxVkey=1
}
var eLJ=_v()
_(lIJ,eLJ)
if(_oz(z,22,oBJ,xAJ,gg)){eLJ.wxVkey=1
}
aJJ.wxXCkey=1
tKJ.wxXCkey=1
eLJ.wxXCkey=1
_(oHJ,lIJ)
var bMJ=_n('view')
_rz(z,bMJ,'class',23,oBJ,xAJ,gg)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,24,oBJ,xAJ,gg)){oNJ.wxVkey=1
}
var xOJ=_v()
_(bMJ,xOJ)
if(_oz(z,25,oBJ,xAJ,gg)){xOJ.wxVkey=1
}
oNJ.wxXCkey=1
xOJ.wxXCkey=1
_(oHJ,bMJ)
_(oFJ,oHJ)
cGJ.wxXCkey=1
_(hEJ,oFJ)
_(fCJ,hEJ)
return fCJ
}
b9I.wxXCkey=2
_2z(z,9,o0I,e,s,gg,b9I,'poi','index','{{poi.id}}')
var e8I=_v()
_(t7I,e8I)
if(_oz(z,26,e,s,gg)){e8I.wxVkey=1
}
e8I.wxXCkey=1
}
else if(_oz(z,27,e,s,gg)){t7I.wxVkey=2
}
t7I.wxXCkey=1
_(l5I,a6I)
_(c3I,l5I)
o4I.wxXCkey=1
_(r,c3I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-trade/restaurant/switch-poi/index.wxml'] = [$gwx16_XC_7, './sub-trade/restaurant/switch-poi/index.wxml'];else __wxAppCode__['sub-trade/restaurant/switch-poi/index.wxml'] = $gwx16_XC_7( './sub-trade/restaurant/switch-poi/index.wxml' );
	;__wxRoute = "sub-trade/restaurant/switch-poi/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-trade/restaurant/switch-poi/index.js";define("sub-trade/restaurant/switch-poi/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../adapter/index.js"),r=e(require("../../../utils/image-scale.js")),n=require("../../../api/index.js").dituiNearbyPois,s={properties:{actInfo:{type:Object,value:{}},poiId:{type:String,value:""},poiIdStr:{type:String,value:""}},data:{list:[],hasNextNearPois:!0,isLoading:!1,hasLoaded:!1},page_size:20,page_index:0,methods:{closeSwitchList:function(){this.triggerEvent("onCloseSwitchList")},onPoiSwitch:function(e){this.triggerEvent("onPoiSwitch",e)},getNearbyPoiList:function(){var e=this;return t(i().mark((function t(){var a,r,s,o,d,c,p,u,_,g,l,h,f,b,x,v;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(i.prev=0,a=e.data.hasNextNearPois,!e.data.isLoading&&a){i.next=4;break}return i.abrupt("return");case 4:return e.data.isLoading=!0,r=e.data,s=r.actInfo,o=s.ditui_act_id,d=s.coupon_id,c=s.coupon_view_id,p=s.activity_id,u=s.tag_id,_=r.poiId,g=r.poiIdStr,l={page_size:e.page_size,page_index:e.page_index,ditui_act_id:o,coupon_id:d,coupon_view_id:c,wm_poi_id:_,poi_id_str:g,activity_id:p,tag_id:u},i.next=9,n(l);case 9:h=i.sent,f=h.nearby_poi_list,b=h.nearby_tip_info,x=h.has_next_page,v=e.data.list,e.setData({hasLoaded:!0,isLoading:!1,nearbyTipInfo:b,hasNextNearPois:x,list:v.concat(e.proccessNearByPos(f))}),e.page_index=e.page_size+e.page_index,i.next=21;break;case 18:i.prev=18,i.t0=i.catch(0),e.setData({isLoading:!1,hasLoaded:!0});case 21:case"end":return i.stop()}}),t,null,[[0,18]])})))()},proccessNearByPos:function(e){return e.forEach((function(e){e.pic_url=(0,r.default)(e.pic_url,300)})),e},onScrollBottom:function(){this.getNearbyPoiList()}},ready:function(){this.page_index=0,this.page_size=20;var e=(0,a.getStore)().getState().recipient.address;this.setData({loc:e}),this.getNearbyPoiList()}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component(s);
},{isPage:false,isComponent:true,currentFile:'sub-trade/restaurant/switch-poi/index.js'});require("sub-trade/restaurant/switch-poi/index.js");